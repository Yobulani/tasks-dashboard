import type { User } from '../types'

export type UserRef = Pick<User, 'id' | 'firstName' | 'lastName'>
