// Simple auth utilities for demo
export async function verifyAdminCredentials(username: string, password: string) {
  // Mock implementation - in real app use proper database verification
  return username === 'admin' && password === 'password';
}

export function createAdminToken() {
  // Mock implementation
  return 'mock-token-' + Math.random().toString(36).substring(2, 15);
}