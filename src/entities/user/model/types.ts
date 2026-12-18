import type { UserRole } from './options'

export interface User {
	id: string
	firstName: string
	lastName: string
	email: string
	role: UserRole
	avatarUrl?: string
	createdAt?: string
}

export type CreateUserDto = Omit<User, 'id'>

export type UpdateUserDto = { id: string } & Partial<User>
