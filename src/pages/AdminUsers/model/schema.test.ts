import { UserFormSchema } from './schema'

describe('UserFormSchema', () => {
	it('Должен пропускать корректные данные', () => {
		const validData = {
			firstName: 'Иван',
			lastName: 'Иванов',
			email: 'ivan@ivan.com',
			role: 'user'
		}

		const result = UserFormSchema.safeParse(validData)

		expect(result.success).toBe(true)
	})

	it('Должен выдавать ошибку, если firstName короче 2-х символов', () => {
		const invalidData = {
			firstName: '1',
			lastName: 'Иванов',
			email: 'ivan@ivan.com',
			role: 'user'
		}

		const result = UserFormSchema.safeParse(invalidData)

		expect(result.success).toBe(false)
		expect(result.error?.issues[0].message).toBe('Минимум 2 символа')
	})

	it('Должен выдавать ошибку, если lastName короче 2-х символов', () => {
		const invalidData = {
			firstName: 'Иван',
			lastName: '1',
			email: 'ivan@ivan.com',
			role: 'user'
		}

		const result = UserFormSchema.safeParse(invalidData)

		expect(result.success).toBe(false)
		expect(result.error?.issues[0].message).toBe('Минимум 2 символа')
	})

	it('должен выдавать ошибку при некорректном e-mail', () => {
		const invalidData = {
			firstName: 'Иван',
			lastName: 'Иванов',
			email: 'не-email',
			role: 'user'
		}

		const result = UserFormSchema.safeParse(invalidData)

		expect(result.success).toBe(false)
		expect(result.error?.issues[0].message).toBe('Введите e-mail')
	})
})
