import { USER_ROLES } from '@/entities/user'
import z from 'zod'

export const UserFormSchema = z.object({
	firstName: z
		.string()
		.min(2, { error: 'Минимум 2 символа' })
		.max(100, { error: 'Максимум 100 символов' }),
	lastName: z
		.string()
		.min(2, { error: 'Минимум 2 символа' })
		.max(100, { error: 'Максимум 100 символов' }),
	email: z.email('Введите e-mail').min(1, { error: 'Введите e-mail' }),
	role: z.enum(USER_ROLES)
})

export type UserFormValues = z.infer<typeof UserFormSchema>
