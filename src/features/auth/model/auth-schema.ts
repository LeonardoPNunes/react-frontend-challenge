import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().email('Informe um email valido'),
  password: z
    .string()
    .min(7, 'A senha deve ter ao menos 7 caracteres'),
});

export type LoginFormValues = z.infer<typeof loginSchema>;
