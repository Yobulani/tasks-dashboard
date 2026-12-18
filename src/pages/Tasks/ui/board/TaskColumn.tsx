import type { Task } from '@/entities/task'
import { useDroppable } from '@dnd-kit/core'
import { TaskBoardItem } from './TaskBoardItem'

interface TaskColumnProps {
	id: string
	tasks: Task[]
	title: string
}

export const TaskColumn = ({ title, tasks, id }: TaskColumnProps) => {
	const { setNodeRef, isOver } = useDroppable({ id })

	return (
		<div
			className={`flex flex-col gap-3 p-4 rounded-lg bg-muted/30 border border-transparent min-h-75 transition-colors ${isOver ? 'bg-muted/60 border-primary' : ''}`}
			ref={setNodeRef}
		>
			<h3 className='font-semibold text-foreground flex justify-between items-center'>
				{title}
				<span className='text-sm font-normal text-muted-foreground bg-background px-2 py-0.5 rounded-full'>
					Задач: {tasks.length}
				</span>
			</h3>
			<div className='space-y-3'>
				{tasks.map(task => (
					<TaskBoardItem
						key={task.id}
						task={task}
					></TaskBoardItem>
				))}
			</div>
		</div>
	)
}
