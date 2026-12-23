import { ThemePersistenceMiddleware } from '@/app/middleware/ThemePersistenceMiddleware'
import { ThemeReducer } from '@/features/theme'
import { baseApi } from '@/shared/api'
import { configureStore } from '@reduxjs/toolkit'

export const store = configureStore({
	reducer: {
		theme: ThemeReducer,
		[baseApi.reducerPath]: baseApi.reducer
	},
	middleware: getDefaultMiddleware =>
		getDefaultMiddleware()
			.prepend(ThemePersistenceMiddleware.middleware)
			.concat(baseApi.middleware)
})
