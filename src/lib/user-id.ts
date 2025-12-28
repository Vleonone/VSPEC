/**
 * User ID Generator
 * Generates unique random user IDs for identification in admin backend
 */

/**
 * Generate a random alphanumeric string
 */
function randomString(length: number): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

/**
 * Generate a unique user ID in format: user_XXXXXXXXXX
 * - Prefix: "user_"
 * - Suffix: 10 alphanumeric characters (excluding confusing chars like 0, O, 1, l, I)
 */
export function generateUserId(): string {
  return `user_${randomString(10)}`;
}

/**
 * Get or create user ID from localStorage
 * Creates a new ID if one doesn't exist
 */
export function getOrCreateUserId(): string {
  const storageKey = 'vspec_user_id';
  let userId = localStorage.getItem(storageKey);

  if (!userId) {
    userId = generateUserId();
    localStorage.setItem(storageKey, userId);
  }

  return userId;
}

/**
 * Get current user ID without creating a new one
 */
export function getUserId(): string | null {
  return localStorage.getItem('vspec_user_id');
}

/**
 * Set a specific user ID (for migration purposes)
 */
export function setUserId(userId: string): void {
  localStorage.setItem('vspec_user_id', userId);
}
