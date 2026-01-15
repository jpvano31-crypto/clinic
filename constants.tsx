
import React from 'react';
import { UserRole, User, Clinic, Patient, Appointment, AppointmentStatus, Plan, Transaction, TransactionType } from './types';
import { LayoutDashboard, Calendar, Users, UserRound, CreditCard, Settings, ShieldCheck, Wallet } from 'lucide-react';

export const MOCK_USER: User = {
  id: 'u1',
  name: 'Clínica Exemplo',
  email: 'clinica@exemplo.com',
  role: UserRole.CLINIC_ADMIN,
  clinicId: 'c1',
  avatar: 'https://picsum.photos/seed/doctor/200',
  balance: 0,
  pendingBalance: 1250.50,
  totalWithdrawn: 4500.00
};

export const ADMIN_MASTER_USER: User = {
  id: 'master',
  name: 'Admin Master',
  email: 'jcodogn@gmail.com',
  role: UserRole.ADMIN_MASTER,
  avatar: 'https://picsum.photos/seed/admin/200',
  balance: 999999999999,
  pendingBalance: 50000.00,
  totalWithdrawn: 0
};

export const MOCK_CLINIC: Clinic = {
  id: 'c1',
  name: 'Clínica Sorriso & Saúde',
  slug: 'sorriso-saude',
  ownerId: 'u1',
  plan: 'PRO',
  status: 'ACTIVE',
  balance: 0,
  pendingBalance: 1250.50,
  saasFeePercent: 2.5 // Taxa fixa do SaaS
};

export const MOCK_PROFESSIONALS: User[] = [
  { id: 'p1', name: 'Dra. Ana Costa', email: 'ana@clinicsync.com', role: UserRole.PROFESSIONAL, specialty: 'Dentista', avatar: 'https://picsum.photos/seed/ana/200', balance: 0, pendingBalance: 0, totalWithdrawn: 0 },
  { id: 'p2', name: 'Dr. Paulo Mendes', email: 'paulo@clinicsync.com', role: UserRole.PROFESSIONAL, specialty: 'Fisioterapeuta', avatar: 'https://picsum.photos/seed/paulo/200', balance: 0, pendingBalance: 0, totalWithdrawn: 0 }
];

export const MOCK_PATIENTS: Patient[] = [
  { id: 'pat1', name: 'Maria Oliveira', email: 'maria@email.com', phone: '(11) 98888-7777', lastVisit: '2023-10-15', noShowCount: 0 },
  { id: 'pat2', name: 'João Santos', email: 'joao@email.com', phone: '(11) 97777-6666', lastVisit: '2023-11-02', noShowCount: 1 }
];

export const MOCK_APPOINTMENTS: Appointment[] = [
  { id: 'a1', patientId: 'pat1', professionalId: 'p1', clinicId: 'c1', dateTime: '2023-12-20T09:00:00', duration: 60, status: AppointmentStatus.CONFIRMED, amount: 250.00 },
  { id: 'a2', patientId: 'pat2', professionalId: 'p2', clinicId: 'c1', dateTime: '2023-12-20T10:30:00', duration: 45, status: AppointmentStatus.PENDING, amount: 180.00 }
];

export const MOCK_TRANSACTIONS: Transaction[] = [
  { id: 't1', date: '2023-12-15 14:30', description: 'Pagamento Paciente Maria Oliveira', amount: 250.00, type: TransactionType.PAYMENT, status: 'COMPLETED' },
  { id: 't2', date: '2023-12-14 09:15', description: 'Saque Transferência Bancária', amount: 1500.00, type: TransactionType.WITHDRAWAL, status: 'COMPLETED' },
  { id: 't3', date: '2023-12-16 11:00', description: 'Split Comissão Profissional Dra. Ana', amount: 100.00, type: TransactionType.SPLIT_COMMISSION, status: 'COMPLETED' }
];

export const PLANS: Plan[] = [
  { id: 'basic', name: 'Básico', price: 99, features: ['1 Profissional', 'Agendamento Online', 'E-mail de Lembrete'], maxProfessionals: 1 },
  { id: 'pro', name: 'Profissional', price: 249, features: ['Até 5 Profissionais', 'WhatsApp Automático', 'Relatórios Avançados'], maxProfessionals: 5 },
  { id: 'premium', name: 'Clínica Premium', price: 499, features: ['Profissionais Ilimitados', 'API de Integração', 'Suporte VIP 24h'], maxProfessionals: 999 }
];

export const SIDEBAR_ITEMS = [
  { label: 'Dashboard', icon: <LayoutDashboard size={20} />, path: '/dashboard', roles: [UserRole.CLINIC_ADMIN] },
  { label: 'Agenda', icon: <Calendar size={20} />, path: '/agenda', roles: [UserRole.CLINIC_ADMIN, UserRole.PROFESSIONAL] },
  { label: 'Pacientes', icon: <Users size={20} />, path: '/patients', roles: [UserRole.CLINIC_ADMIN, UserRole.PROFESSIONAL] },
  { label: 'Profissionais', icon: <UserRound size={20} />, path: '/professionals', roles: [UserRole.CLINIC_ADMIN] },
  { label: 'Carteira Real', icon: <Wallet size={20} />, path: '/billing', roles: [UserRole.CLINIC_ADMIN] },
  { label: 'Configurações', icon: <Settings size={20} />, path: '/settings', roles: [UserRole.CLINIC_ADMIN] },
  { label: 'Admin SaaS', icon: <ShieldCheck size={20} />, path: '/saas-admin', roles: [UserRole.ADMIN_MASTER] },
];
