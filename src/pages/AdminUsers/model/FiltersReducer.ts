import type { UserRole } from '@/entities/user'
import type { GetUsersParams } from '@/entities/user/model/GetUsersParams'

export const reducerInitialState: GetUsersParams = {
	search: '',
	limit: 10,
	page: 1
}

export type Action =
	| { type: 'setSearch'; value: string }
	| { type: 'setRole'; value: UserRole | null }
	| {
			type: 'setSort'
			value: GetUsersParams['sortBy']
	  }
	| { type: 'setPage'; page: number }

export const filtersReducer = (
	state: GetUsersParams,
	action: Action
): GetUsersParams => {
	switch (action.type) {
		case 'setSearch':
			return { ...state, search: action.value, page: 1 }
		case 'setRole':
			return { ...state, role: action.value || undefined, page: 1 }
		case 'setSort':
			const sameColumn = state.sortBy === action.value

			return {
				...state,
				sortBy: action.value,
				order: sameColumn ? switchOrder(state.order) : 'asc'
			}
		case 'setPage':
			return { ...state, page: 1 }
	}
}

function switchOrder(order: 'asc' | 'desc' | undefined) {
	return order === 'asc' ? 'desc' : 'asc'
}
