import { Button } from '@/components/ui/button'
import { UserTable } from './UserTable'
import { UserFormDialog } from './UserFormDialog'
import { useReducer } from 'react'
import { UserFilters } from './UserFilters'
import { filtersReducer, reducerInitialState } from '../model/FiltersReducer'

const AdminUsers = () => {
	const [filters, dispatch] = useReducer(filtersReducer, reducerInitialState)

	return (
		<div className='p-8'>
			<div className='flex flex-col items-start gap-4 mb-6'>
				<UserFormDialog
					trigger={
						<Button
							variant='default'
							size='sm'
						>
							+ Создать пользователя
						</Button>
					}
				></UserFormDialog>

				<UserFilters
					filters={filters}
					dispatch={dispatch}
				></UserFilters>
			</div>

			<UserTable
				filters={filters}
				dispatch={dispatch}
			></UserTable>
		</div>
	)
}

export default AdminUsers
