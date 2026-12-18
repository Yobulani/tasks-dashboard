import type { User } from '../model/types'

export const formatUserName = (
	user: Pick<User, 'firstName' | 'lastName'> | undefined | null,
	short: boolean = false
) => {
	if (!user) {
		return ''
	}

	const filtered = [user.firstName, user.lastName].filter(Boolean)

	return short
		? filtered.map(item => item.charAt(0).toLocaleUpperCase()).join('')
		: filtered.join(' ')
}
