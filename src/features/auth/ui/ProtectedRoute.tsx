import { Navigate, useOutlet } from 'react-router-dom'
import { useGetMeQuery, type UserRole } from '@/entities/user'

interface ProtectedRouteProps {
	requiredRole: UserRole
}

export const ProtectedRoute = ({ requiredRole }: ProtectedRouteProps) => {
	const outlet = useOutlet()
	const { data, isError, isLoading } = useGetMeQuery()

	if (isLoading) {
		return <p>Загрузка</p>
	}

	if (isError) {
		return (
			<Navigate
				to='/login'
				replace
			></Navigate>
		)
	}

	if (data?.role !== requiredRole) {
		return (
			<Navigate
				to='/403'
				replace
			></Navigate>
		)
	}

	return outlet
}
