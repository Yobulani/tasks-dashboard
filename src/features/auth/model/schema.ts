import z from 'zod'

export const AuthFormSchema = z.object({
	email: z.email({ error: 'Введите корректный e-mail' }),
	password: z.string().min(1, { error: 'Введите пароль' })
})

export type AuthFormValues = z.infer<typeof AuthFormSchema>
