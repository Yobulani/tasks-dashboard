export type PaginatedResponse<T> = {
	data: T[]
	meta: {
		limit: number
		page: number
		pages: number
		total: number
	}
}
