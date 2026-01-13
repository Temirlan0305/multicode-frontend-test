import { z } from "zod"

export const personSchema = z.object({
  fullName: z.string().min(3, "Введите ФИО (мин 3 символа)"),
  email: z.string().email("Некорректный email"),
  tel: z
    .string()
    .min(6, "Телефон слишком короткий")
    .regex(/^[+\d][\d\s()-]*$/, "Некорректный телефон"),
});

export type PersonFormValues = z.infer<typeof personSchema>;
