import { ProfileForm } from './ProfileForm'
import { renderWithProviders } from '@/test/utils'
import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

const mockUpdateUser = vi.fn()

const mockOnFinish = vi.fn()

vi.mock('@/entities/user', async importOriginal => {
	const actual = await importOriginal<typeof import('@/entities/user')>()

	return {
		...actual,
		useUpdateUserMutation: () => [mockUpdateUser, { isLoading: false }]
	}
})

const mockCurrentUser = {
	id: '123',
	firstName: 'Иван',
	lastName: 'Иванов',
	email: 'ivan@ivan.com',
	role: 'user' as const
}

describe('ProfileForm', () => {
	beforeEach(() => {
		vi.clearAllMocks()

		mockUpdateUser.mockReturnValue({ unwrap: () => Promise.resolve({ id: 1 }) })
	})

	it('Должен вызывать мутацию updateUser при корректных данных', async () => {
		const user = userEvent.setup()

		renderWithProviders(
			<ProfileForm
				currentUser={mockCurrentUser}
				onFinish={mockOnFinish}
			/>
		)

		const nameInput = screen.getByPlaceholderText('Иван')
		await user.clear(nameInput)
		await user.type(nameInput, 'петр')

		await user.click(screen.getByRole('button', { name: /сохранить/i }))

		await waitFor(() => {
			expect(mockUpdateUser).toHaveBeenCalledOnce()
			expect(mockUpdateUser).toHaveBeenCalledWith({
				id: '123',
				firstName: 'петр',
				lastName: 'Иванов',
				email: 'ivan@ivan.com',
				avatarUrl: undefined
			})
			expect(mockOnFinish).toHaveBeenCalled()
		})
	})

	it('Должен вызвать onFinish при отмене без вызова мутации', async () => {
		const user = userEvent.setup()

		renderWithProviders(
			<ProfileForm
				currentUser={mockCurrentUser}
				onFinish={mockOnFinish}
			/>
		)

		const nameInput = screen.getByPlaceholderText('Иван')
		await user.clear(nameInput)
		await user.type(nameInput, 'петр')

		await user.click(screen.getByRole('button', { name: /отмена/i }))

		expect(mockOnFinish).toHaveBeenCalled()
		expect(mockUpdateUser).not.toHaveBeenCalled()
	})

	it('Должен показать ошибки валидации при коротком имени и фамилии', async () => {
		const user = userEvent.setup()

		renderWithProviders(
			<ProfileForm
				currentUser={mockCurrentUser}
				onFinish={mockOnFinish}
			/>
		)

		const firstNameInput = screen.getByPlaceholderText('Иван')
		await user.clear(firstNameInput)
		await user.type(firstNameInput, 'п')

		const lastNameInput = screen.getByPlaceholderText('Иванов')
		await user.clear(lastNameInput)
		await user.type(lastNameInput, 'п')

		await user.click(screen.getByRole('button', { name: /сохранить/i }))

		await waitFor(() => {
			expect(screen.getAllByText('Минимум 2 символа').length).toEqual(2)
			expect(mockUpdateUser).not.toHaveBeenCalled()
			expect(mockOnFinish).not.toHaveBeenCalled()
		})
	})
})
