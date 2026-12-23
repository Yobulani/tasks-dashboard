import { Outlet } from 'react-router-dom'
import { ThemeProvider } from '../providers/ThemeProvider'

export const RootLayout = () => {
	return (
		<ThemeProvider>
			<Outlet></Outlet>
		</ThemeProvider>
	)
}
