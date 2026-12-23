import { useNavigate } from 'react-router-dom'
import { useLoginMutation } from '../model/authApi'
import { Input } from '@/components/ui/input'
import { useForm } from 'react-hook-form'
import { AuthFormSchema, type AuthFormValues } from '../model/schema'
import { zodResolver } from '@hookform/resolvers/zod'
import { FormField } from '@/shared/ui'
import { Button } from '@/components/ui/button'
import type { FetchBaseQueryError } from '@reduxjs/toolkit/query'

export const LoginForm = () => {
	const [doLogin, { isLoading, isError, error }] = useLoginMutation()

	const {
		register,
		handleSubmit,
		formState: { errors }
	} = useForm<AuthFormValues>({
		resolver: zodResolver(AuthFormSchema),
		defaultValues: {
			email: '',
			password: ''
		}
	})
	const navigate = useNavigate()

	const handleLogin = async (formData: AuthFormValues) => {
		await doLogin(formData).unwrap()

		navigate('/')
	}

	return (
		<form
			onSubmit={handleSubmit(handleLogin)}
			className='flex flex-col gap-4'
		>
			<FormField
				label='E-mail'
				error={errors.email?.message}
			>
				<Input
					{...register('email')}
					placeholder='mail@mail.com'
				/>
			</FormField>
			<FormField
				label='Пароль'
				error={errors.password?.message}
			>
				<Input
					type='password'
					{...register('password')}
					placeholder='*********'
				/>
			</FormField>

			{isError && (
				<p className='text-red-500 text'>
					{(error as FetchBaseQueryError)?.status === 401
						? 'Неверный логин или пароль'
						: 'Ошибка сервера'}
				</p>
			)}

			<Button
				disabled={isLoading}
				type='submit'
				size='lg'
				variant='action'
			>
				Войти
			</Button>
		</form>
	)
}
