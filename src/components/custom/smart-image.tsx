'use client';

import { useState, useEffect, useRef } from 'react';
import { ImageOff } from 'lucide-react';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackText?: string;
  maxRetries?: number;
  onError?: () => void;
  onLoad?: () => void;
}

export default function SmartImage({
  src,
  alt,
  className = '',
  fallbackText = 'Imagem não disponível',
  maxRetries = 3,
  onError,
  onLoad,
}: SmartImageProps) {
  const [imageState, setImageState] = useState<'loading' | 'loaded' | 'error'>('loading');
  const [currentSrc, setCurrentSrc] = useState(src);
  const [retryCount, setRetryCount] = useState(0);
  const imgRef = useRef<HTMLImageElement>(null);
  const cacheKey = `img_cache_${src}`;

  useEffect(() => {
    // Verificar cache local primeiro
    const cachedImage = localStorage.getItem(cacheKey);
    if (cachedImage) {
      setCurrentSrc(cachedImage);
      setImageState('loaded');
      return;
    }

    // Reset state quando src mudar
    setImageState('loading');
    setCurrentSrc(src);
    setRetryCount(0);
  }, [src, cacheKey]);

  const handleImageLoad = () => {
    setImageState('loaded');
    
    // Cachear imagem carregada com sucesso
    try {
      localStorage.setItem(cacheKey, currentSrc);
    } catch (e) {
      // Ignorar erros de quota do localStorage
      console.warn('Failed to cache image:', e);
    }

    onLoad?.();
  };

  const handleImageError = () => {
    if (retryCount < maxRetries) {
      // Tentar novamente com delay progressivo
      const delay = Math.pow(2, retryCount) * 1000; // 1s, 2s, 4s
      setTimeout(() => {
        setRetryCount(prev => prev + 1);
        setCurrentSrc(`${src}?retry=${retryCount + 1}`);
      }, delay);
    } else {
      // Após todas as tentativas, mostrar fallback
      setImageState('error');
      onError?.();
    }
  };

  const validateImageContent = async (url: string): Promise<boolean> => {
    try {
      const response = await fetch(url, { method: 'HEAD' });
      const contentType = response.headers.get('content-type');
      return response.ok && contentType?.startsWith('image/') === true;
    } catch {
      return false;
    }
  };

  useEffect(() => {
    if (currentSrc && imageState === 'loading') {
      validateImageContent(currentSrc).then(isValid => {
        if (!isValid && retryCount === 0) {
          handleImageError();
        }
      });
    }
  }, [currentSrc, imageState, retryCount]);

  if (imageState === 'loading') {
    return (
      <div className={`${className} bg-gradient-to-br from-gray-100 to-gray-200 animate-pulse flex items-center justify-center`}>
        <div className="text-center p-4">
          <div className="w-12 h-12 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
          <p className="text-sm text-gray-600 font-medium">Carregando imagem...</p>
          {retryCount > 0 && (
            <p className="text-xs text-gray-500 mt-1">
              Tentativa {retryCount} de {maxRetries}
            </p>
          )}
        </div>
      </div>
    );
  }

  if (imageState === 'error') {
    return (
      <div className={`${className} bg-gradient-to-br from-gray-50 to-gray-100 flex flex-col items-center justify-center border-2 border-dashed border-gray-300`}>
        <div className="text-center p-6">
          <div className="bg-gray-200 rounded-full p-4 inline-block mb-3">
            <ImageOff className="w-8 h-8 text-gray-400" />
          </div>
          <p className="text-sm font-medium text-gray-600 mb-1">{fallbackText}</p>
          <p className="text-xs text-gray-500">
            A imagem não pôde ser carregada
          </p>
        </div>
      </div>
    );
  }

  return (
    <img
      ref={imgRef}
      src={currentSrc}
      alt={alt}
      className={className}
      onLoad={handleImageLoad}
      onError={handleImageError}
      loading="lazy"
      decoding="async"
    />
  );
}
