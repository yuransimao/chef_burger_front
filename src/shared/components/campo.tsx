'use client'

import type { Control, FieldPath, FieldValues } from 'react-hook-form'
import { cn } from '@/shared/lib/utils'
import { FormControl, FormField, FormItem, FormLabel, FormMessage, Input, Textarea } from './ui'

interface CampoProps<T extends FieldValues, S>
  extends Omit<React.ComponentProps<'input'>, 'name' | 'form'> {
  control: Control<T, unknown, S>
  name: FieldPath<T>
  label: string
  placeholder: string
  icon?: React.ReactNode
  multilinha?: boolean
}

/** Campo de texto com etiqueta e mensagem de erro, ligado ao formulário. */
export function Campo<T extends FieldValues, S>({
  control, name, label, placeholder, icon, multilinha, className, ...props
}: CampoProps<T, S>) {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem className={cn('content-start', className)}>
          <FormLabel>{label}</FormLabel>
          {multilinha ? (
            <FormControl>
              <Textarea {...field} placeholder={placeholder} className="resize-none" />
            </FormControl>
          ) : (
            <div className="relative">
              {icon && (
                <span className="absolute inset-y-0 left-3 flex items-center text-muted-foreground [&_svg]:size-4">
                  {icon}
                </span>
              )}
              <FormControl>
                <Input
                  {...props}
                  {...field}
                  placeholder={placeholder}
                  className={cn('h-10', icon && 'pl-9')}
                />
              </FormControl>
            </div>
          )}
          <FormMessage className="text-xs" />
        </FormItem>
      )}
    />
  )
}
