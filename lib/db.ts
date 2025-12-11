// lib/db.ts
import fs from 'fs';
import path from 'path';

const dbPath = path.join(process.cwd(), 'data', 'users.json');

export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  role: string;
}

export function getUsers(): User[] {
  if (!fs.existsSync(dbPath)) {
    return [];
  }
  const fileData = fs.readFileSync(dbPath, 'utf8');
  return JSON.parse(fileData);
}

export function addUser(user: User) {
  const users = getUsers();
  users.push(user);
  fs.writeFileSync(dbPath, JSON.stringify(users, null, 2));
}

export function findUserByEmail(email: string): User | undefined {
  const users = getUsers();
  return users.find((u) => u.email === email);
}