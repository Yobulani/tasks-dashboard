import { ProjectCard, type Project } from '@/entities/project'
import type { Task } from '@/entities/task'
import { useGetUsersQuery } from '@/entities/user'
import { memo } from 'react'
import { useProjectStats } from '../model/useProjectStats'
import { formatName } from '@/shared/lib/formatName'

interface ProjectCardItemProps {
	project: Project
	tasks?: Task[]
}
export const ProjectCardItem = memo(
	({ project, tasks }: ProjectCardItemProps) => {
		const { data: users } = useGetUsersQuery()

		const ownerName = formatName(users?.find(user => user.id === project.id))
		const { done, progress, total } = useProjectStats(tasks, project.id)

		return (
			<ProjectCard
				project={project}
				ownerName={ownerName}
				doneTasks={done}
				progress={progress}
				totalTasks={total}
			></ProjectCard>
		)
	}
)
