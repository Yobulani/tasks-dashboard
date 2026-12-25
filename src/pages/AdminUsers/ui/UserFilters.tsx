import { Input } from '@/components/ui/input'
import { UserRoleSelect } from '@/entities/user'
import type { GetUsersParams } from '@/entities/user/model/GetUsersParams'
import type { Dispatch } from 'react'
import type { Action } from '../model/FiltersReducer'

interface UserFiltersProps {
	filters: GetUsersParams
	dispatch: Dispatch<Action>
}

export const UserFilters = ({ filters, dispatch }: UserFiltersProps) => {
	return (
		<div className='grid grid-cols-2 gap-4'>
			<Input
				placeholder='Имя или e-mail'
				value={filters.search}
				onChange={e => dispatch({ type: 'setSearch', value: e.target.value })}
			/>
			<UserRoleSelect
				value={filters.role ?? null}
				onChange={value => dispatch({ type: 'setRole', value })}
				allowAll
			></UserRoleSelect>
		</div>
	)
}
