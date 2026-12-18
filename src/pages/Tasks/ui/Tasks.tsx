import { useGetProjectQuery } from '@/entities/project'
import { TaskCardSkeletonList, useGetTasksQuery } from '@/entities/task'
import {
	TaskFilters,
	useFilteredTasks,
	type TaskFiltersState
} from '@/features/task-filters'
import { TaskFormDialog } from './dialogs/TaskFormDialog'
import { TaskBoard } from './board/TaskBoard'
import { TaskBoardSkeleton } from './board/TaskBoardSkeleton'
import { useDeferredValue, useState } from 'react'
import { DisplayModeSwitcher, type DisplayMode } from './DisplayModeSwitcher'
import { useSearchParams } from 'react-router-dom'
import { TaskList } from './list/TaskList'

const Tasks = () => {
	const [searchParams] = useSearchParams()
	const projectId = searchParams.get('projectId')

	const { isLoading, isError, data: tasks } = useGetTasksQuery()
	const { data: project } = useGetProjectQuery(projectId!, {
		skip: !projectId
	})

	const [displayMode, setDisplayMode] = useState<DisplayMode>('dashboard')
	const [filters, setFilters] = useState<TaskFiltersState>({
		search: '',
		priority: '',
		status: '',
		assigneeId: null,
		projectId: projectId ?? null
	})

	const deferredFilters = useDeferredValue(filters)
	const filteredTasks = useFilteredTasks(tasks, deferredFilters)

	const content =
		displayMode === 'list' ? (
			<TaskList tasks={filteredTasks}></TaskList>
		) : (
			<TaskBoard tasks={filteredTasks}></TaskBoard>
		)
	const skeleton =
		displayMode === 'list' ? (
			<TaskCardSkeletonList></TaskCardSkeletonList>
		) : (
			<TaskBoardSkeleton></TaskBoardSkeleton>
		)

	if (isError) {
		return <div className='p-8 text-red-500'>Oops...</div>
	}

	return (
		<div className='p-8'>
			<div className='flex flex-col gap-4 mb-6'>
				{project && (
					<h2 className='text-muted-foreground'>
						Задачи для проекта: {project.name}
					</h2>
				)}

				<div className='flex items-center justify-between'>
					<TaskFormDialog></TaskFormDialog>

					<DisplayModeSwitcher
						displayMode={displayMode}
						setDisplayMode={setDisplayMode}
					></DisplayModeSwitcher>
				</div>

				<TaskFilters
					filters={filters}
					onChange={setFilters}
				></TaskFilters>
			</div>

			<div>{isLoading ? skeleton : content}</div>
		</div>
	)
}

export default Tasks
