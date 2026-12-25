import { useGetUsersQuery } from '../api/userApi'
import {
	Combobox,
	ComboboxContent,
	ComboboxEmpty,
	ComboboxInput,
	ComboboxItem,
	ComboboxList
} from '@/components/ui/combobox'
import { formatName } from '@/shared/lib/formatName'
import { useMemo } from 'react'

interface UserSelectProps {
	value: string | null
	onChange: (value: string | null) => void
}

export const UserSelect = ({ value, onChange }: UserSelectProps) => {
	const { data: users } = useGetUsersQuery()

	const items = useMemo(
		() => [
			{ label: 'Исполнитель не назначен', value: '' },
			...(users?.data.map(user => ({
				label: `${formatName(user)}`,
				value: user.id
			})) ?? [])
		],
		[users]
	)

	const selectedItem = useMemo(
		() => items.find(item => item.value === value),
		[items, value]
	)

	return (
		<Combobox
			items={items}
			value={selectedItem ?? null}
			onValueChange={v => onChange(!v ? null : v.value)}
		>
			<ComboboxInput
				placeholder='Выберите пользователя...'
				className='w-full'
			/>
			<ComboboxContent>
				<ComboboxEmpty>Пользователь не найден</ComboboxEmpty>
				<ComboboxList>
					{(item: (typeof items)[number]) => (
						<ComboboxItem
							value={item}
							key={item.value}
						>
							{item.label}
						</ComboboxItem>
					)}
				</ComboboxList>
			</ComboboxContent>
		</Combobox>
	)
}
