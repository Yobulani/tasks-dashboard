import { ProfileView } from './ProfileView'
import { useState } from 'react'
import { ProfileForm } from './ProfileForm'
import { useGetMeQuery } from '@/entities/user'

const Profile = () => {
	const [isEditing, setIsEditing] = useState(false)
	const { data: currentUser } = useGetMeQuery()

	const onEdit = () => setIsEditing(true)
	const onFinish = () => setIsEditing(false)

	if (!currentUser) {
		return null
	}

	return (
		<div className='p-8'>
			<div className='max-w-xl mx-auto bg-card border border-border rounded-xl shadow-sm'>
				<div className='bg-card border border-border rounded-xl shadow-sm'>
					{!isEditing ? (
						<ProfileView
							currentUser={currentUser}
							onEdit={onEdit}
						></ProfileView>
					) : (
						<ProfileForm
							currentUser={currentUser}
							onFinish={onFinish}
						></ProfileForm>
					)}
				</div>
			</div>
		</div>
	)
}

export default Profile
