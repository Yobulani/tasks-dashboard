import { baseApi } from '@/shared/api'

type LoginData = { email: string; password: string }

export const authApi = baseApi.injectEndpoints({
	endpoints: build => ({
		login: build.mutation<void, LoginData>({
			query: body => ({
				url: '/auth/login',
				method: 'POST',
				body
			}),
			invalidatesTags: ['User']
		}),
		logout: build.mutation<void, void>({
			query: () => ({
				url: '/auth/logout',
				method: 'POST'
			}),
			async onQueryStarted(_, { dispatch, queryFulfilled }) {
				try {
					await queryFulfilled
				} finally {
					dispatch(baseApi.util.resetApiState())
				}
			}
		})
	})
})

export const { useLoginMutation, useLogoutMutation } = authApi
