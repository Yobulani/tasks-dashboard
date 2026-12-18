import type { User } from '../model/types'

export type UserRef = Pick<User, 'id' | 'firstName' | 'lastName'>
