import type { FirebaseError } from 'firebase/app'

const AUTH_ERROR_MESSAGES: Record<string, string> = {
  'auth/email-already-in-use': 'An account with this email already exists.',
  'auth/invalid-email': 'Please enter a valid email address.',
  'auth/operation-not-allowed': 'Email/password sign-in is not enabled.',
  'auth/weak-password': 'Password is too weak. Use at least 6 characters.',
  'auth/user-disabled': 'This account has been disabled.',
  'auth/user-not-found': 'No account found with this email.',
  'auth/wrong-password': 'Incorrect email or password.',
  'auth/invalid-credential': 'Incorrect email or password.',
  'auth/too-many-requests': 'Too many attempts. Please try again later.',
  'auth/popup-closed-by-user': 'Sign-in popup was closed before completing.',
  'auth/network-request-failed': 'Network error. Check your connection.',
  'auth/username-already-taken': 'This username is already taken.',
  'auth/configuration-not-found': 'Firebase Auth is not configured correctly. Please enable authentication in Firebase Console and verify your web config.',
  'auth/invalid-api-key': 'Firebase API key is invalid. Please verify your web config in Firebase Console.',
}

export function getAuthErrorMessage(error: unknown): string {
  if (error && typeof error === 'object' && 'code' in error) {
    const code = (error as FirebaseError).code
    if (code in AUTH_ERROR_MESSAGES) return AUTH_ERROR_MESSAGES[code]
  }

  if (error instanceof Error && error.message) {
    return error.message
  }

  return 'Something went wrong. Please try again.'
}
