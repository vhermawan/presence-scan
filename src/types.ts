export interface Student {
  name: string;
  nim: string;
  presenceAt: string;
  createdAt: string;
  updatedAt: string;
}

export interface ApiResponse<T = unknown> {
  success?: boolean;
  error?: string;
  data?: T;
}

export interface PresenceResult {
  success?: boolean;
  error?: string;
  alreadyPresent?: boolean;
  student?: { name: string; nim: string };
}
