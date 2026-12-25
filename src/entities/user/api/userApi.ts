import { baseApi } from '@/shared/api'
import {
	type CreateUserDto,
	type UpdateUserDto,
	type User
} from '../model/types'
import type { GetUsersParams } from '../model/GetUsersParams'
import type { PaginatedResponse } from '@/shared/model'

export const userApi = baseApi.injectEndpoints({
	endpoints: build => ({
		getMe: build.query<User, void>({
			query: () => '/users/me',
			providesTags: ['User']
		}),
		getUsers: build.query<PaginatedResponse<User>, GetUsersParams | void>({
			query: params => ({ url: '/users', params: params ?? undefined }),
			providesTags: ['User']
		}),
		createUser: build.mutation<User, CreateUserDto>({
			query: body => ({
				url: '/users',
				method: 'POST',
				body
			}),
			invalidatesTags: ['User']
		}),
		updateUser: build.mutation<User, UpdateUserDto>({
			query: ({ id, ...body }) => ({
				url: `/users/${id}`,
				method: 'PATCH',
				body
			}),
			invalidatesTags: ['User']
		}),
		removeUser: build.mutation<User, string>({
			query: id => ({
				url: `/users/${id}`,
				method: 'DELETE'
			}),
			invalidatesTags: ['User']
		})
	})
})

export const {
	useGetMeQuery,
	useGetUsersQuery,
	useCreateUserMutation,
	useRemoveUserMutation,
	useUpdateUserMutation
} = userApi
