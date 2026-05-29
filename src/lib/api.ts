const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

interface ApiOptions {
  method?: string;
  body?: unknown;
  token?: string;
}

async function apiRequest<T>(endpoint: string, options: ApiOptions = {}): Promise<T> {
  const { method = 'GET', body, token } = options;

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_URL}${endpoint}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: 'Request failed' }));
    throw new Error(error.error?.message || error.error || 'API request failed');
  }

  return response.json();
}

export const api = {
  // Auth
  getNonce: (address: string) => apiRequest<{ nonce: string }>('/api/auth/nonce', { method: 'POST', body: { address } }),
  verify: (address: string, signature: string) => apiRequest<{ token: string }>('/api/auth/verify', { method: 'POST', body: { address, signature } }),

  // User
  getProfile: (token: string) => apiRequest('/api/users/me', { token }),
  updateProfile: (token: string, data: any) => apiRequest('/api/users/me', { method: 'PUT', body: data, token }),
  getStats: (token: string) => apiRequest('/api/users/me/stats', { token }),

  // Chips
  getChips: () => apiRequest('/api/chips'),
  getChip: (id: string) => apiRequest(`/api/chips/${id}`),
  purchaseChip: (token: string, chipId: string, txHash: string) => apiRequest('/api/chips/purchase', { method: 'POST', body: { chipId, txHash }, token }),

  // Transactions
  getTransactions: (token: string) => apiRequest('/api/transactions', { token }),
  withdraw: (token: string, amount: number, toAddress?: string) => apiRequest('/api/transactions/withdraw', { method: 'POST', body: { amount, toAddress }, token }),

  // Referrals
  getReferralStats: (token: string) => apiRequest('/api/referrals/stats', { token }),
  getReferralTree: (token: string) => apiRequest('/api/referrals/tree', { token }),
  applyReferral: (token: string, code: string) => apiRequest('/api/referrals/apply', { method: 'POST', body: { referralCode: code }, token }),

  // Admin
  getAdminStats: (token: string) => apiRequest('/api/admin/stats', { token }),
  getAdminUsers: (token: string, page?: number) => apiRequest(`/api/admin/users?page=${page || 1}`, { token }),
  updateUserStatus: (token: string, userId: string, status: string) => apiRequest(`/api/admin/users/${userId}/status`, { method: 'PATCH', body: { status }, token }),
};
