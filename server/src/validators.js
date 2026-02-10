import { z } from 'zod';

export const contactSchema = z.object({
  name: z.string().min(2, 'Имя должно содержать минимум 2 символа').max(100),
  grade: z.string().optional(),
  subject: z.string().optional(),
  goal: z.string().optional(),
  contact: z.string().min(3, 'Контакт должен содержать минимум 3 символа').max(200),
  message: z.string().max(1000, 'Сообщение слишком длинное').optional(),
  company: z.string().optional(), // Honeypot field
});