export type { Project } from './model/types'

export { ProjectCard } from './ui/ProjectCard'
export { ProjectSelect } from './ui/ProjectSelect'

export {
	useGetProjectQuery,
	useGetProjectsQuery,
	useCreateProjectMutation,
	useUpdateProjectMutation,
	useRemoveProjectMutation
} from './api/projectApi'
