'use client'

import { useState } from 'react'
import Image from 'next/image'
import { UtensilsCrossed } from 'lucide-react'
import { cn } from '@/shared/lib/utils'

interface ImagemProps {
  src: string
  alt: string
  sizes: string
  className?: string
}

/** Preenche o elemento pai (que tem de ser `relative`). Se a imagem falhar, mostra um ícone. */
export function Imagem({ src, alt, sizes, className }: ImagemProps) {
  const [falhou, setFalhou] = useState<string | null>(null)

  if (!src || falhou === src) {
    return (
      <span
        role={alt ? 'img' : undefined}
        aria-label={alt || undefined}
        className="absolute inset-0 flex items-center justify-center bg-muted text-muted-foreground"
      >
        <UtensilsCrossed className="size-1/3 max-h-10" aria-hidden />
      </span>
    )
  }

  return (
    <Image
      fill
      src={src}
      alt={alt}
      sizes={sizes}
      // Só as imagens do utfs.io passam pelo optimizador (ver next.config.ts).
      unoptimized={!src.startsWith('https://utfs.io/')}
      className={cn('object-cover', className)}
      onError={() => setFalhou(src)}
    />
  )
}
