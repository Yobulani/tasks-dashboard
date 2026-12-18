import type { UserRef } from '@/entities/user/model/@x/task'
import type { TaskPriority, TaskStatus } from './options'
import type { ProjectRef } from '@/entities/project/model/@x/task'

export interface Task {
	id: string
	title: string
	description: string
	status: TaskStatus
	priority: TaskPriority
	assignee: UserRef | null
	project: ProjectRef
	createdAt: string
}

export type UpdateTaskDto = Partial<
	Omit<Task, 'id | createdAt | assignee | project'>
> & {
	assigneeId?: string | null
	projectId?: string
}

export type CreateTaskDto = Omit<
	Task,
	'id' | 'assignee' | 'project' | 'createdAt'
> & {
	assigneeId?: string | null
	projectId: string
}
