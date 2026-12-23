import { useGetMeQuery } from '@/entities/user'
import { PageLoader } from '@/shared/ui'
import { Navigate } from 'react-router-dom'

export const HomeComponent = () => {
	const { data, isError, isLoading } = useGetMeQuery()

	if (isError) {
		return (
			<Navigate
				to='/login'
				replace={true}
			></Navigate>
		)
	}

	if (isLoading) {
		return <PageLoader></PageLoader>
	}

	return data?.role === 'user' ? (
		<Navigate
			to='/dashboard'
			replace={true}
		></Navigate>
	) : (
		<Navigate
			to='/admin'
			replace={true}
		></Navigate>
	)
}
