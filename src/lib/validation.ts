/** Sanitize user-facing text input — strips control chars and trims whitespace. */
export function sanitizeInput(value: string): string {
  return value.replace(/[\x00-\x1F\x7F]/g, '').trim()
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export function isValidUsername(username: string): boolean {
  return /^[a-zA-Z0-9_]{3,20}$/.test(username)
}

export type PasswordStrength = 'weak' | 'fair' | 'good' | 'strong'

export interface PasswordStrengthResult {
  score: number
  label: PasswordStrength
  checks: {
    length: boolean
    uppercase: boolean
    lowercase: boolean
    number: boolean
    special: boolean
  }
}

export function getPasswordStrength(password: string): PasswordStrengthResult {
  const checks = {
    length: password.length >= 8,
    uppercase: /[A-Z]/.test(password),
    lowercase: /[a-z]/.test(password),
    number: /\d/.test(password),
    special: /[^A-Za-z0-9]/.test(password),
  }

  const score = Object.values(checks).filter(Boolean).length

  const labels: PasswordStrength[] = ['weak', 'weak', 'fair', 'good', 'strong']
  const label = labels[Math.min(score, 4)]

  return { score, label, checks }
}

export function validateLoginForm(email: string, password: string) {
  const errors: Record<string, string> = {}

  if (!email) errors.email = 'Email is required'
  else if (!isValidEmail(email)) errors.email = 'Enter a valid email address'

  if (!password) errors.password = 'Password is required'
  else if (password.length < 6) errors.password = 'Password must be at least 6 characters'

  return errors
}

export function validateSignUpForm(
  username: string,
  email: string,
  password: string,
  confirmPassword: string,
  termsAccepted: boolean,
) {
  const errors: Record<string, string> = {}

  if (!username) errors.username = 'Username is required'
  else if (!isValidUsername(username))
    errors.username = '3–20 characters: letters, numbers, underscore only'

  if (!email) errors.email = 'Email is required'
  else if (!isValidEmail(email)) errors.email = 'Enter a valid email address'

  if (!password) errors.password = 'Password is required'
  else if (getPasswordStrength(password).score < 3)
    errors.password = 'Use a stronger password (8+ chars, mixed case, number)'

  if (!confirmPassword) errors.confirmPassword = 'Confirm your password'
  else if (password !== confirmPassword) errors.confirmPassword = 'Passwords do not match'

  if (!termsAccepted) errors.terms = 'You must accept the Terms & Conditions'

  return errors
}
