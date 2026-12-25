import { ProjectCard, type Project } from '@/entities/project'
import type { Task } from '@/entities/task'
import { memo } from 'react'
import { useProjectStats } from '../model/useProjectStats'

interface ProjectCardItemProps {
	project: Project
	tasks?: Task[]
}
export const ProjectCardItem = memo(
	({ project, tasks }: ProjectCardItemProps) => {
		const { done, progress, total } = useProjectStats(tasks, project.id)

		return (
			<ProjectCard
				project={project}
				doneTasks={done}
				progress={progress}
				totalTasks={total}
			></ProjectCard>
		)
	}
)
