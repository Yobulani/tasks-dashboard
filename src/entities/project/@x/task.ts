import type { Project } from '../model/types'

export type ProjectRef = Pick<Project, 'id' | 'name'>
