import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { useGetMeQuery } from '@/entities/user'
import { LogoutButton } from '@/features/auth'
import { SwitchThemeButton } from '@/features/theme'
import { useDocumentTitle, useRouteTitle } from '@/shared/lib'
import { formatName } from '@/shared/lib/formatName'

const Header = () => {
	const { data: currentUser } = useGetMeQuery()
	const title = useRouteTitle()

	useDocumentTitle(title)

	return (
		<div className='flex justify-between border-b items-center pl-2'>
			<h1>{title}</h1>
			<div className='flex justify-between gap-2'>
				<SwitchThemeButton></SwitchThemeButton>
				<div className='flex items-center gap-3'>
					<div className='flex items-center gap-2'>
						<Avatar className='w-5 h-5'>
							{currentUser?.avatarUrl && (
								<AvatarImage src={currentUser.avatarUrl} />
							)}
							<AvatarFallback className='text-2xl'>
								{formatName(currentUser, true)}
							</AvatarFallback>
						</Avatar>
						<span className='text-sm text-gray-600 truncate max-w-25 sm:max-w-40'>
							{formatName(currentUser)}
						</span>
					</div>
					<LogoutButton></LogoutButton>
				</div>
			</div>
		</div>
	)
}

export default Header
