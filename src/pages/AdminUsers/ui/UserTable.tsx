import { Button } from '@/components/ui/button'
import {
	TableHeader,
	TableRow,
	TableHead,
	TableBody,
	TableCell,
	Table
} from '@/components/ui/table'
import { useGetUsersQuery } from '@/entities/user'
import { ArrowDown, ArrowUp, LucideSquarePen, LucideTrash } from 'lucide-react'
import { DeleteUserButton } from './DeleteUserButton'
import { UserFormDialog } from './UserFormDialog'
import { formatName } from '@/shared/lib/formatName'
import type { GetUsersParams } from '@/entities/user/model/GetUsersParams'
import type { Dispatch } from 'react'
import type { Action } from '../model/FiltersReducer'
import { useDebounce } from '../lib/debounce'
import { PageLoader } from '@/shared/ui'

interface UserTableProps {
	filters: GetUsersParams
	dispatch: Dispatch<Action>
}

const columns = [
	{ key: 'lastName', label: 'Имя' },
	{ key: 'email', label: 'Email' },
	{ key: 'role', label: 'Роль' }
] as const

export const UserTable = ({ filters, dispatch }: UserTableProps) => {
	const debouncedSearch = useDebounce(filters.search, 300)

	const {
		isLoading,
		isError,
		data: users
	} = useGetUsersQuery({
		...filters,
		search: debouncedSearch
	})

	if (isLoading) {
		return <PageLoader></PageLoader>
	}

	if (isError) {
		return <p className='text-red-500'>Oops..</p>
	}

	if (!users?.data || !users.data.length) {
		return <p className='text-foreground-muted'>Пользователей нет</p>
	}

	return (
		<Table>
			<TableHeader>
				<TableRow>
					{columns.map(column => (
						<TableHead
							className='cursor-pointer'
							key={column.key}
							onClick={() => dispatch({ type: 'setSort', value: column.key })}
						>
							<div className='flex items-center gap-1'>
								{column.label}
								{filters.sortBy === column.key &&
									(filters.order === 'asc' ? (
										<ArrowUp className='w-4 h-4' />
									) : (
										<ArrowDown className='w-4 h-4' />
									))}
							</div>
						</TableHead>
					))}
					<TableHead>Действия</TableHead>
				</TableRow>
			</TableHeader>
			<TableBody>
				{users.data.map(user => (
					<TableRow key={user.id}>
						<TableCell>{formatName(user)}</TableCell>
						<TableCell>{user.email}</TableCell>
						<TableCell>{user.role}</TableCell>
						<TableCell>
							<UserFormDialog
								initialValue={user}
								trigger={
									<Button
										variant='ghost'
										size='icon'
									>
										<LucideSquarePen className='w-5 h-5 text-purple-500 hover:text-purple-700'></LucideSquarePen>
									</Button>
								}
							></UserFormDialog>
							<DeleteUserButton
								user={user}
								trigger={
									<LucideTrash className='w-5 h-5 text-purple-500 hover:text-purple-700'></LucideTrash>
								}
							></DeleteUserButton>
						</TableCell>
					</TableRow>
				))}
			</TableBody>
		</Table>
	)
}
