import Image from 'next/image'
import { cn } from '@/shared/lib/utils'

export function LogoImage({ className }: { className?: string }) {
  return (
    <div className={cn('relative h-14 w-40', className)}>
      <Image fill priority sizes="200px" className="object-contain" src="/chefburger.png" alt="Chef Burger" />
    </div>
  )
}
