import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { type, ingredients, imageData } = body;

    // Validar chave da API
    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json(
        { error: 'Chave da API OpenAI não configurada. Configure nas variáveis de ambiente.' },
        { status: 500 }
      );
    }

    let prompt = '';
    let messages: any[] = [];

    if (type === 'ingredients') {
      // Gerar receita baseada em ingredientes
      prompt = `Crie uma receita completa e detalhada usando os seguintes ingredientes: ${ingredients}.

IMPORTANTE: Retorne APENAS um objeto JSON válido (sem markdown, sem \`\`\`json) no seguinte formato exato:

{
  "name": "Nome da Receita",
  "description": "Descrição breve e apetitosa da receita",
  "ingredients": ["ingrediente 1 com quantidade", "ingrediente 2 com quantidade", ...],
  "instructions": [
    {
      "step": "Descrição MUITO detalhada do passo 1 com técnicas específicas, temperaturas, texturas esperadas e pontos de atenção",
      "time": "tempo estimado (ex: 5 min)",
      "tip": "Dica profissional e útil para este passo específico, incluindo como saber se está no ponto certo",
      "icon": "prep"
    },
    {
      "step": "Descrição MUITO detalhada do passo 2 com informações precisas sobre o processo",
      "time": "tempo estimado",
      "tip": "Dica profissional para garantir sucesso neste passo",
      "icon": "cook"
    }
  ],
  "totalTime": "tempo total (ex: 30 min)",
  "difficulty": "Fácil, Médio ou Difícil",
  "nutrition": {
    "calories": 450,
    "protein": 25,
    "carbs": 40,
    "fat": 15
  },
  "tips": [
    "Dica geral profissional 1 sobre armazenamento ou variações",
    "Dica geral profissional 2 sobre técnicas ou substituições",
    "Dica geral profissional 3 sobre apresentação ou acompanhamentos"
  ]
}

Ícones disponíveis: prep, knife, fire, cook, mix, drain, serve

REQUISITOS OBRIGATÓRIOS:
- Mínimo de 6-8 passos bem detalhados
- Cada passo deve ter pelo menos 2-3 frases explicativas
- Inclua temperaturas específicas quando aplicável (ex: "fogo médio", "180°C")
- Mencione texturas e pontos de referência visual (ex: "até dourar", "até formar bolhas")
- Dicas devem ser práticas e específicas para cada passo
- Instruções devem ser claras o suficiente para um iniciante seguir`;

      messages = [
        {
          role: 'system',
          content: 'Você é um chef profissional especializado em criar receitas extremamente detalhadas e didáticas. Suas instruções são tão completas que até um iniciante consegue seguir. Sempre retorne apenas JSON válido, sem markdown.'
        },
        {
          role: 'user',
          content: prompt
        }
      ];
    } else if (type === 'image') {
      // Validar se a imagem foi enviada
      if (!imageData) {
        return NextResponse.json(
          { error: 'Nenhuma imagem foi enviada. Por favor, faça upload de uma foto.' },
          { status: 400 }
        );
      }

      // Validar formato da imagem
      if (!imageData.startsWith('data:image/')) {
        return NextResponse.json(
          { error: 'Formato de imagem inválido. Use PNG, JPG ou JPEG.' },
          { status: 400 }
        );
      }

      // Identificar receita por imagem
      prompt = `Analise esta imagem de comida e identifique o prato com precisão. Depois, crie uma receita EXTREMAMENTE completa e detalhada para preparar este prato exato.

IMPORTANTE: Retorne APENAS um objeto JSON válido (sem markdown, sem \`\`\`json) no seguinte formato exato:

{
  "name": "Nome EXATO do Prato Identificado",
  "description": "Descrição detalhada do prato identificado na imagem, incluindo características visuais",
  "ingredients": ["ingrediente 1 com quantidade PRECISA", "ingrediente 2 com quantidade PRECISA", ...],
  "instructions": [
    {
      "step": "Descrição MUITO detalhada do passo 1 com técnicas específicas, temperaturas exatas, texturas esperadas e pontos de atenção críticos",
      "time": "tempo estimado preciso (ex: 5 min)",
      "tip": "Dica profissional e específica para este passo, incluindo como identificar o ponto certo visualmente",
      "icon": "prep"
    },
    {
      "step": "Descrição MUITO detalhada do passo 2 com informações precisas sobre o processo, incluindo o que observar",
      "time": "tempo estimado preciso",
      "tip": "Dica profissional para garantir o resultado perfeito neste passo",
      "icon": "cook"
    }
  ],
  "totalTime": "tempo total realista (ex: 45 min)",
  "difficulty": "Fácil, Médio ou Difícil",
  "nutrition": {
    "calories": 450,
    "protein": 25,
    "carbs": 40,
    "fat": 15
  },
  "tips": [
    "Dica profissional 1 sobre como armazenar ou reaquecer",
    "Dica profissional 2 sobre variações regionais ou substituições",
    "Dica profissional 3 sobre apresentação ou acompanhamentos ideais"
  ]
}

Ícones disponíveis: prep, knife, fire, cook, mix, drain, serve

REQUISITOS OBRIGATÓRIOS:
- Identifique o prato CORRETAMENTE baseado na imagem
- Mínimo de 7-10 passos MUITO bem detalhados
- Cada passo deve ter 3-4 frases explicativas com detalhes técnicos
- Inclua temperaturas ESPECÍFICAS e tempos PRECISOS
- Mencione texturas, cores e pontos de referência visual em cada etapa
- Explique COMO fazer cada técnica (não apenas "refogue", mas "refogue em fogo médio mexendo constantemente até ficar translúcido, cerca de 3-4 minutos")
- Dicas devem ser profissionais e práticas
- Instruções devem permitir que alguém recrie o prato da foto com precisão`;

      messages = [
        {
          role: 'system',
          content: 'Você é um chef profissional especializado em identificar pratos e criar receitas EXTREMAMENTE detalhadas e técnicas. Suas instruções são tão completas e precisas que qualquer pessoa consegue recriar o prato exatamente como na foto. Sempre retorne apenas JSON válido, sem markdown.'
        },
        {
          role: 'user',
          content: [
            {
              type: 'text',
              text: prompt
            },
            {
              type: 'image_url',
              image_url: {
                url: imageData,
                detail: 'high'
              }
            }
          ]
        }
      ];
    }

    // Chamar OpenAI API com timeout e retry
    let lastError: any = null;
    let retryCount = 0;
    const maxRetries = 2;

    while (retryCount <= maxRetries) {
      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 60000); // 60s timeout

        const response = await fetch('https://api.openai.com/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
          },
          body: JSON.stringify({
            model: 'gpt-4o',
            messages: messages,
            max_tokens: 3000,
            temperature: 0.7,
          }),
          signal: controller.signal,
        });

        clearTimeout(timeoutId);

        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}));
          console.error('OpenAI API Error:', {
            status: response.status,
            statusText: response.statusText,
            error: errorData
          });
          
          // Mensagens de erro específicas
          if (response.status === 401) {
            return NextResponse.json(
              { error: 'Chave da API OpenAI inválida. Verifique suas credenciais nas variáveis de ambiente.' },
              { status: 500 }
            );
          } else if (response.status === 429) {
            return NextResponse.json(
              { error: 'Limite de requisições atingido. Aguarde alguns instantes e tente novamente.' },
              { status: 429 }
            );
          } else if (response.status === 400) {
            const errorMessage = errorData?.error?.message || 'Erro ao processar a solicitação';
            return NextResponse.json(
              { error: `Erro na requisição: ${errorMessage}. Verifique se a imagem está no formato correto.` },
              { status: 400 }
            );
          } else if (response.status === 500 || response.status === 502 || response.status === 503) {
            throw new Error('Erro temporário no servidor da OpenAI. Tentando novamente...');
          }
          
          throw new Error(`Erro ${response.status}: ${errorData?.error?.message || 'Erro desconhecido na API'}`);
        }

        const data = await response.json();
        
        // Validar resposta
        if (!data.choices || !data.choices[0] || !data.choices[0].message) {
          throw new Error('Resposta inválida da API - estrutura de dados incorreta');
        }

        let recipeText = data.choices[0].message.content.trim();

        // Remover markdown se presente
        recipeText = recipeText.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();

        // Parse do JSON com tratamento de erro
        let recipe;
        try {
          recipe = JSON.parse(recipeText);
        } catch (parseError) {
          console.error('Erro ao fazer parse do JSON:', parseError);
          console.error('Texto recebido:', recipeText.substring(0, 500));
          throw new Error('A IA retornou um formato inválido. Tente novamente.');
        }

        // Validar estrutura da receita
        if (!recipe.name || !recipe.ingredients || !recipe.instructions) {
          console.error('Receita com estrutura inválida:', recipe);
          throw new Error('Receita gerada com dados incompletos. Tente novamente.');
        }

        // Validar que ingredients é um array
        if (!Array.isArray(recipe.ingredients) || recipe.ingredients.length === 0) {
          throw new Error('Lista de ingredientes inválida. Tente novamente.');
        }

        // Validar que instructions é um array
        if (!Array.isArray(recipe.instructions) || recipe.instructions.length === 0) {
          throw new Error('Instruções de preparo inválidas. Tente novamente.');
        }

        return NextResponse.json({ recipe });

      } catch (fetchError: any) {
        lastError = fetchError;
        retryCount++;
        
        if (fetchError.name === 'AbortError') {
          console.error('Timeout na requisição para OpenAI');
          if (retryCount <= maxRetries) {
            console.log(`Tentativa ${retryCount} de ${maxRetries}...`);
            await new Promise(resolve => setTimeout(resolve, 1000 * retryCount)); // Backoff exponencial
            continue;
          }
        } else if (retryCount <= maxRetries && fetchError.message.includes('temporário')) {
          console.log(`Tentativa ${retryCount} de ${maxRetries}...`);
          await new Promise(resolve => setTimeout(resolve, 1000 * retryCount));
          continue;
        }
        
        break;
      }
    }

    // Se chegou aqui, todas as tentativas falharam
    throw lastError || new Error('Erro ao processar a requisição');

  } catch (error: any) {
    console.error('Error generating recipe:', {
      message: error.message,
      stack: error.stack,
      name: error.name
    });
    
    // Retornar mensagem de erro específica e útil
    let errorMessage = 'Erro ao gerar receita. Tente novamente.';
    
    if (error.message.includes('API')) {
      errorMessage = 'Erro ao comunicar com a IA. Verifique sua conexão e tente novamente.';
    } else if (error.message.includes('timeout') || error.message.includes('Timeout')) {
      errorMessage = 'A requisição demorou muito. Tente com uma imagem menor ou tente novamente.';
    } else if (error.message.includes('parse') || error.message.includes('JSON')) {
      errorMessage = 'Erro ao processar a resposta da IA. Tente novamente.';
    } else if (error.message.includes('inválid')) {
      errorMessage = error.message;
    } else if (error.name === 'AbortError') {
      errorMessage = 'A requisição foi cancelada por timeout. Tente com uma imagem menor.';
    }
    
    return NextResponse.json(
      { error: errorMessage },
      { status: 500 }
    );
  }
}
