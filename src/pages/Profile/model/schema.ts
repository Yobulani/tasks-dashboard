import z from 'zod'

export const profileSchema = z.object({
	firstName: z
		.string()
		.max(50, 'Максимум 50 символов')
		.min(2, 'Минимум 2 символа'),
	lastName: z
		.string()
		.max(50, 'Максимум 50 символов')
		.min(2, 'Минимум 2 символа'),
	email: z.email('Некорректный e-mail'),
	avatarUrl: z.string().optional()
})

export type ProfileFormValues = z.infer<typeof profileSchema>
