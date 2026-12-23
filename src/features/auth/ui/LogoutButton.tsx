import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { useLogoutMutation } from '../model/authApi'

export const LogoutButton = () => {
	const navigate = useNavigate()
	const [logout] = useLogoutMutation()

	const handleLogout = async () => {
		await logout()

		navigate('/login', { replace: true })
	}

	return (
		<Button
			variant='ghost'
			size='sm'
			onClick={handleLogout}
		>
			Выйти
		</Button>
	)
}
