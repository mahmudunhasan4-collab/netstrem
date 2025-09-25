export interface User {
  id: string;
  email: string;
  avatar_url?: string;
  preferences?: Record<string, any>;
}

export interface Repository {
  id: string;
  url: string;
  name: string;
  status: 'active' | 'inactive';
  metadata?: Record<string, any>;
}

export interface Favorite {
  id: string;
  user_id: string;
  content_id: string;
  added_at: string;
}

export interface History {
  id: string;
  user_id: string;
  content_id: string;
  progress: number;
  last_watched: string;
}
