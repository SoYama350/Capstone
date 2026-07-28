import type { Timestamp } from 'firebase/firestore'

export type UserRole = 'user' | 'admin'

export interface UserProfile {
  uid: string
  username: string
  usernameLower: string
  email: string
  emailLower: string
  createdAt: Timestamp
  lastLogin: Timestamp
  photoURL: string
  role: UserRole
}

export interface AuthFormErrors {
  username?: string
  email?: string
  password?: string
  confirmPassword?: string
  terms?: string
  general?: string
}
