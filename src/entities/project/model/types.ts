import type { UserRef } from '@/entities/user/@x/project'

export interface Project {
	id: string
	name: string
	description: string
	owner: UserRef
	taskCount: number
}

export type UpdateProjectDto = Partial<
	Omit<Project, 'id | owner | taskCount'>
> & {
	ownerId: string
}

export type CreateProjectDto = Omit<Project, 'id' | 'owner' | 'taskCount'> & {
	ownerId: string
}
