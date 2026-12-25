import type { UserRef } from '@/entities/user/@x/project'

export interface Project {
	id: string
	name: string
	description: string
	owner: UserRef
	taskCount: number
}

export type CreateProjectDto = Omit<Project, 'id' | 'taskCount'>

export type UpdateProjectDto = { id: string } & Partial<CreateProjectDto>
