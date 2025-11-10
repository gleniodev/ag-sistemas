export enum IntentionStatus {
  PENDING = 'pending',
  APPROVED = 'approved',
  REJECTED = 'rejected',
}

export enum MemberStatus {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
  SUSPENDED = 'suspended',
}

export enum ReferralStatus {
  PENDING = 'pending',
  IN_PROGRESS = 'in_progress',
  CLOSED = 'closed',
  LOST = 'lost',
}

export interface Intention {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  status: IntentionStatus;
  createdAt: string;
  updatedAt: string;
}

export interface Member {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  position: string;
  bio?: string;
  website?: string;
  linkedin?: string;
  address?: {
    street?: string;
    city?: string;
    state?: string;
    zipCode?: string;
  };
  status: MemberStatus;
  joinedAt: string;
}

export interface Referral {
  id: string;
  fromMember: {
    id: string;
    name: string;
    company: string;
  };
  toMember: {
    id: string;
    name: string;
    company: string;
  };
  clientName: string;
  clientContact?: string;
  description: string;
  estimatedValue?: number;
  status: ReferralStatus;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}
