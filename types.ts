
export enum UserRole {
  ADMIN_MASTER = 'ADMIN_MASTER',
  CLINIC_ADMIN = 'CLINIC_ADMIN',
  PROFESSIONAL = 'PROFESSIONAL',
  PATIENT = 'PATIENT'
}

export enum AppointmentStatus {
  CONFIRMED = 'CONFIRMED',
  PENDING = 'PENDING',
  CANCELLED = 'CANCELLED',
  COMPLETED = 'COMPLETED'
}

export enum TransactionType {
  PAYMENT = 'PAYMENT',
  WITHDRAWAL = 'WITHDRAWAL',
  REFUND = 'REFUND',
  SPLIT_COMMISSION = 'SPLIT_COMMISSION'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  clinicId?: string;
  specialty?: string;
  avatar?: string;
  balance: number;
  pendingBalance: number;
  totalWithdrawn: number;
}

export interface Clinic {
  id: string;
  name: string;
  slug: string;
  ownerId: string;
  plan: 'BASIC' | 'PRO' | 'PREMIUM';
  status: 'ACTIVE' | 'PAST_DUE' | 'TRIAL';
  balance: number;
  pendingBalance: number;
  saasFeePercent: number;
}

export interface Patient {
  id: string;
  name: string;
  email: string;
  phone: string;
  lastVisit?: string;
  noShowCount: number;
}

export interface Appointment {
  id: string;
  patientId: string;
  professionalId: string;
  clinicId: string;
  dateTime: string;
  duration: number; // in minutes
  status: AppointmentStatus;
  notes?: string;
  amount: number; // Real transaction amount
}

export interface Plan {
  id: string;
  name: string;
  price: number;
  features: string[];
  maxProfessionals: number;
}

export interface Transaction {
  id: string;
  date: string;
  description: string;
  amount: number;
  type: TransactionType;
  status: 'COMPLETED' | 'PENDING' | 'FAILED' | 'PROCESSING';
}
