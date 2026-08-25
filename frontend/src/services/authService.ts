import type { User, UserRole } from '../types';
import { delay, readJson, removeKey, uid, writeJson } from './storage';

const USERS_KEY = 'ks_users';
const SESSION_KEY = 'ks_session';

interface StoredUser extends User {
  password: string;
}

const DEFAULT_USERS: StoredUser[] = [
  {
    id: 'u_demo',
    name: 'Demo Farmer',
    email: 'demo@kisansetu.in',
    phone: '9876500012',
    role: 'farmer' as UserRole,
    state: 'Maharashtra',
    district: 'Nashik',
    createdAt: '2026-01-15T06:00:00.000Z',
    password: 'kisan1234',
  },
];

function loadUsers(): StoredUser[] {
  const users = readJson<StoredUser[]>(USERS_KEY, []);
  if (users.length === 0) {
    writeJson(USERS_KEY, DEFAULT_USERS);
    return DEFAULT_USERS;
  }
  return users;
}

function toPublic(user: StoredUser): User {
  const { password: _password, ...rest } = user;
  return rest;
}

export interface RegisterInput {
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  state: string;
  district?: string;
  password: string;
}

export async function register(input: RegisterInput): Promise<User> {
  await delay();
  const users = loadUsers();
  const email = input.email.trim().toLowerCase();
  if (users.some((u) => u.email === email)) {
    throw new Error('An account with this email already exists. Please sign in.');
  }
  const user: StoredUser = {
    id: uid('u_'),
    name: input.name.trim(),
    email,
    phone: input.phone.trim(),
    role: input.role,
    state: input.state,
    district: input.district?.trim() || undefined,
    createdAt: new Date().toISOString(),
    password: input.password,
  };
  users.push(user);
  writeJson(USERS_KEY, users);
  writeJson(SESSION_KEY, user.id);
  return toPublic(user);
}

export async function login(email: string, password: string): Promise<User> {
  await delay();
  const users = loadUsers();
  const normalized = email.trim().toLowerCase();
  const found = users.find((u) => u.email === normalized);
  if (!found || found.password !== password) {
    throw new Error('Invalid email or password. Try the demo account below.');
  }
  writeJson(SESSION_KEY, found.id);
  return toPublic(found);
}

export function getCurrentUser(): User | null {
  const sessionId = readJson<string | null>(SESSION_KEY, null);
  if (!sessionId) return null;
  const users = loadUsers();
  const found = users.find((u) => u.id === sessionId);
  return found ? toPublic(found) : null;
}

export function logout(): void {
  removeKey(SESSION_KEY);
}

export interface ProfilePatch {
  name?: string;
  phone?: string;
  state?: string;
  district?: string;
}

export async function updateProfile(userId: string, patch: ProfilePatch): Promise<User> {
  await delay();
  const users = loadUsers();
  const index = users.findIndex((u) => u.id === userId);
  if (index === -1) throw new Error('Account not found.');
  const updated: StoredUser = { ...users[index]!, ...patch };
  users[index] = updated;
  writeJson(USERS_KEY, users);
  return toPublic(updated);
}
