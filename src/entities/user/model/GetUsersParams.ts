import type { UserRole } from './options'

export type GetUsersParams = {
	page?: number
	limit?: number
	search?: string
	sortBy?: 'lastName' | 'email' | 'role'
	order?: 'asc' | 'desc'
	role?: UserRole
}
