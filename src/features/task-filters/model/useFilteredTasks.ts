import type { Task, TaskPriority, TaskStatus } from '@/entities/task'
import { useMemo } from 'react'

export interface TaskFiltersState {
	search: string
	status: TaskStatus | ''
	priority: TaskPriority | ''
	assigneeId: string | null
	projectId: string | null
}

export const useFilteredTasks = (
	tasks: Task[] | undefined,
	{ search, status, priority, assigneeId, projectId }: TaskFiltersState
) => {
	return useMemo(() => {
		if (!tasks) {
			return []
		}

		return tasks?.filter(task => {
			const matchesSearch = task.title
				.toLowerCase()
				.includes(search.toLowerCase())
			const matchesStatus = !status || task.status === status
			const matchesPriority = !priority || task.priority === priority
			const isAssigned = !assigneeId || task.assignee?.id === assigneeId
			const matchesProject = !projectId || task.project.id === projectId

			return (
				matchesPriority &&
				matchesSearch &&
				matchesStatus &&
				isAssigned &&
				matchesProject
			)
		})
	}, [tasks, priority, search, status, assigneeId, projectId])
}
