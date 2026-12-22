'use client'

import Image from 'next/image'
import Autoplay from 'embla-carousel-autoplay'
import { Carousel, CarouselContent, CarouselItem } from '@/shared/components'

const BANNERS = ['/BannerChefeburguer.png', '/ChefBurguerBanner2.png']

export function PromoBanner() {
  return (
    <Carousel
      aria-label="Promoções"
      opts={{ align: 'start', loop: true }}
      plugins={[Autoplay({ delay: 5000, stopOnMouseEnter: true, stopOnInteraction: false })]}
    >
      <CarouselContent>
        {BANNERS.map((src, indice) => (
          <CarouselItem key={src}>
            <Image
              src={src}
              alt=""
              width={1200}
              height={400}
              priority={indice === 0}
              sizes="(min-width: 1024px) 60vw, 100vw"
              className="h-auto w-full rounded-3xl"
            />
          </CarouselItem>
        ))}
      </CarouselContent>
    </Carousel>
  )
}
