import {
	CheckSquare,
	FolderKanban,
	LayoutDashboard,
	User,
	type LucideIcon
} from 'lucide-react'
import { useMemo } from 'react'
import { NavLink } from 'react-router-dom'

interface MenuItem {
	path: string
	label: string
	icon: LucideIcon
	end?: boolean
}

const Sidebar = () => {
	const Links: MenuItem[] = useMemo(
		() => [
			{ path: '', label: 'Дашборд', icon: LayoutDashboard, end: true },
			{ path: 'projects', label: 'Проекты', icon: FolderKanban },
			{ path: 'tasks', label: 'Задачи', icon: CheckSquare },
			{ path: 'profile', label: 'Профиль', icon: User }
		],
		[]
	)

	return (
		<aside className='w-16 md:w-64 shrink-0 flex flex-col h-screen bg-card border-r'>
			<nav className='flex-1 p-2 md:p-6 flex-col space-y-1'>
				{Links.map(({ path, label, icon: Icon, end }) => (
					<NavLink
						end={end}
						viewTransition
						className={({ isActive }) =>
							`flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors justify-center md:justify-start ${
								isActive
									? 'bg-blue-100 text-blue-700'
									: 'text-gray-600 hover:bg-gray-100  hover:text-gray-900'
							}`
						}
						to={path}
						key={label}
					>
						<Icon className='w-5 h-5' />
						<span className='hidden md:inline-block'>{label}</span>
					</NavLink>
				))}
			</nav>
		</aside>
	)
}

export default Sidebar
