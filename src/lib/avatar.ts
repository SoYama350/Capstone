/** Generate a deterministic avatar URL from a username using DiceBear. */
export function generateAvatarUrl(username: string): string {
  const seed = encodeURIComponent(username.trim() || 'player')
  return `https://api.dicebear.com/9.x/shapes/svg?seed=${seed}&backgroundColor=0b1f3a,d4af37&backgroundType=gradientLinear`
}
