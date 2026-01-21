export type Gender = 'male' | 'female' | 'non-binary' | 'other';
export type CrushStatus = 'pending' | 'matched' | 'rejected';

export interface User {
  id: string;
  name: string;
  email: string;
  age: number;
  gender: Gender;
  avatarUrl?: string;
  bio?: string;
}

export interface Crush {
  id: string;
  userId: string;
  targetUserId: string;
  status: CrushStatus;
  createdAt: Date;
}

export interface DiscoveryUser extends User {
  distance?: number;
  compatibilityScore: number;
  alreadyCrushed: boolean;
}
