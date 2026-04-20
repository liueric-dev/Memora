// API Helpers for Memora
// Uses httpOnly cookies for auth - no token handling in frontend

const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL || '';

interface FetchOptions extends RequestInit {
  params?: Record<string, string>;
}

async function fetchApi<T>(
  endpoint: string,
  options: FetchOptions = {}
): Promise<T> {
  const { params, ...fetchOptions } = options;

  // Build URL with query params
  let url = `${API_BASE}${endpoint}`;
  if (params) {
    const queryString = new URLSearchParams(params).toString();
    if (queryString) {
      url += `?${queryString}`;
    }
  }

  const response = await fetch(url, {
    ...fetchOptions,
    credentials: 'include', // Send httpOnly cookies
    headers: {
      ...fetchOptions.headers,
      'Content-Type': 'application/json',
    } satisfies HeadersInit,
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({
      message: 'Request failed',
      status: response.status,
    }));
    throw new Error(error.message || `HTTP ${response.status}`);
  }

  // Handle empty response
  const text = await response.text();
  if (!text) {
    return {} as T;
  }

  return JSON.parse(text);
}

export const api = {
  // Auth endpoints
  auth: {
    signIn: async (email: string, password: string) => {
      return fetchApi<{ user: User; token: string }>('/api/auth/signin', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      });
    },

    signUp: async (
      email: string,
      password: string,
      displayName?: string
    ) => {
      return fetchApi<{ user: User; token: string }>('/api/auth/signup', {
        method: 'POST',
        body: JSON.stringify({ email, password, display_name: displayName }),
      });
    },

    signInWithGoogle: async () => {
      window.location.href = `${API_BASE}/api/auth/google`;
    },

    signOut: async () => {
      return fetchApi<{ success: boolean }>('/api/auth/signout', {
        method: 'POST',
      });
    },

    me: async () => {
      try {
        return fetchApi<User>('/api/auth/me');
      } catch {
        return null;
      }
    },
  },

  // Decks endpoints
  decks: {
    list: async () => {
      return fetchApi<Deck[]>('/api/decks');
    },

    get: async (id: string) => {
      return fetchApi<Deck & { cards: Card[] }>(`/api/decks/${id}`);
    },

    create: async (data: CreateDeckInput) => {
      return fetchApi<Deck>('/api/decks', {
        method: 'POST',
        body: JSON.stringify(data),
      });
    },

    update: async (id: string, data: UpdateDeckInput) => {
      return fetchApi<Deck>(`/api/decks/${id}`, {
        method: 'PATCH',
        body: JSON.stringify(data),
      });
    },

    delete: async (id: string) => {
      return fetchApi<{ success: boolean }>(`/api/decks/${id}`, {
        method: 'DELETE',
      });
    },
  },

  // Cards endpoints
  cards: {
    list: async (deckId: string, filters?: {
      status?: CardStatusFilter;
      showArchived?: boolean;
    }) => {
      const params: Record<string, string> = {};
      if (filters?.status) params.status = filters.status;
      if (filters?.showArchived) params.show_archived = 'true';
      return fetchApi<Card[]>(`/api/decks/${deckId}/cards`, { params });
    },

    get: async (id: string) => {
      return fetchApi<Card>(`/api/cards/${id}`);
    },

    create: async (deckId: string, data: CreateCardInput) => {
      return fetchApi<Card>(`/api/decks/${deckId}/cards`, {
        method: 'POST',
        body: JSON.stringify(data),
      });
    },

    update: async (id: string, data: UpdateCardInput) => {
      return fetchApi<Card>(`/api/cards/${id}`, {
        method: 'PATCH',
        body: JSON.stringify(data),
      });
    },

    archive: async (id: string, archived: boolean) => {
      return fetchApi<Card>(`/api/cards/${id}`, {
        method: 'PATCH',
        body: JSON.stringify({ archived }),
      });
    },

    delete: async (id: string) => {
      return fetchApi<{ success: boolean }>(`/api/cards/${id}`, {
        method: 'DELETE',
      });
    },
  },

  // Study endpoints
  study: {
    getSession: async (deckId?: string, mode?: 'due' | 'all') => {
      const params: Record<string, string> = {};
      if (mode) params.mode = mode;
      const path = deckId
        ? `/api/study/${deckId}`
        : '/api/study/all';
      return fetchApi<StudySession>(path, { params });
    },

    submitReview: async (cardId: string, grade: 'again' | 'hard' | 'good' | 'easy') => {
      return fetchApi<{ success: boolean; nextCard?: Card }>(
        '/api/study/review',
        {
          method: 'POST',
          body: JSON.stringify({ card_id: cardId, grade }),
        }
      );
    },
  },

  // Stats endpoints
  stats: {
    get: async () => {
      return fetchApi<Stats>('/api/stats');
    },
  },
};
