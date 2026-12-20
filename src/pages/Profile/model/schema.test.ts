import { profileSchema } from './schema'

describe('profileSchema', () => {
	it('Должен пропускать корректные данные', () => {
		const validData = {
			firstName: 'Иван',
			lastName: 'Иванов',
			email: 'ivan@ivan.com'
		}

		const result = profileSchema.safeParse(validData)

		expect(result.success).toBe(true)
	})

	it('Должен выдавать ошибку, если name короче 2-х символов', () => {
		const invalidData = {
			firstName: '1',
			lastName: '1',
			email: 'ivan@ivan.com'
		}

		const result = profileSchema.safeParse(invalidData)

		expect(result.success).toBe(false)
		expect(result.error?.issues[0].message).toBe('Минимум 2 символа')
	})

	it('должен выдавать ошибку при некорректном e-mail', () => {
		const invalidData = {
			firstName: 'Иван',
			lastName: 'Иванов',
			email: 'not email'
		}

		const result = profileSchema.safeParse(invalidData)

		expect(result.success).toBe(false)
		expect(result.error?.issues[0].message).toBe('Некорректный e-mail')
	})
})
