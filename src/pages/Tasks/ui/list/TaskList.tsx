import type { Task } from '@/entities/task'
import { TaskListItem } from './TaskListItem'

interface TaskListProps {
	tasks?: Task[]
}

export const TaskList = ({ tasks }: TaskListProps) => {
	if (!tasks || tasks.length === 0) {
		return <p className='text-foreground-muted'>Задач пока нет</p>
	}

	return (
		<div className='flex flex-col gap-4 p-4'>
			{tasks.map(task => (
				<TaskListItem
					key={task.id}
					task={task}
				></TaskListItem>
			))}
		</div>
	)
}
