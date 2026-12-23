import { z } from 'zod'

/** Regras partilhadas pelos formulários. São as mesmas do backend. */
export const campos = {
  nome: z.string().trim().min(2, 'Indique o seu nome').max(80, 'Nome demasiado longo'),
  email: z.email('Insira um endereço de email válido'),
  telefone: z
    .string()
    .refine((valor) => /^(\+244)?9\d{8}$/.test(valor.replace(/[\s-]/g, '')), {
      error: 'Número inválido (ex.: +244 923 456 789 ou 923456789)',
    }),
  endereco: z
    .string()
    .trim()
    .min(5, 'O endereço deve ter pelo menos 5 caracteres')
    .max(100, 'Endereço demasiado longo'),
  novaSenha: z
    .string()
    .min(8, 'A palavra-passe deve ter pelo menos 8 caracteres')
    .max(72, 'A palavra-passe pode ter no máximo 72 caracteres'),
  codigo: z.string().trim().regex(/^\d{6}$/, 'O código tem 6 números'),
  senha: z.string().min(1, 'Indique a palavra-passe'),
  observacoes: z.string().trim().max(200, 'Máximo de 200 caracteres'),
  imagem: z.url({ protocol: /^https$/, error: 'Indique um endereço que comece por https://' }),
}
