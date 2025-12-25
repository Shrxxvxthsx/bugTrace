
export enum UserRole {
  ADMIN = 'ADMIN',
  DEVELOPER = 'DEVELOPER',
  TESTER = 'TESTER'
}

export enum BugStatus {
  NEW = 'NEW',
  ASSIGNED = 'ASSIGNED',
  IN_PROGRESS = 'IN_PROGRESS',
  FIXED = 'FIXED',
  CLOSED = 'CLOSED'
}

export enum Priority {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
  CRITICAL = 'CRITICAL'
}

export enum Severity {
  TRIVIAL = 'TRIVIAL',
  MINOR = 'MINOR',
  MAJOR = 'MAJOR',
  BLOCKER = 'BLOCKER'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
}

export interface Bug {
  id: string;
  title: string;
  description: string;
  stepsToReproduce: string;
  status: BugStatus;
  priority: Priority;
  severity: Severity;
  reporterId: string;
  assigneeId?: string;
  projectId: string;
  createdAt: number;
  updatedAt: number;
}

export interface Comment {
  id: string;
  bugId: string;
  userId: string;
  text: string;
  timestamp: number;
}

export interface AuditLog {
  id: string;
  bugId: string;
  userId: string;
  action: string;
  field?: string;
  oldValue?: string;
  newValue?: string;
  timestamp: number;
}

export interface Project {
  id: string;
  name: string;
  description: string;
}
