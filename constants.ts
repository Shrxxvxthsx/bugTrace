
import { UserRole, BugStatus, Priority, Severity, User, Project, Bug } from './types';

export const COLORS = {
  [BugStatus.NEW]: 'bg-blue-100 text-blue-700 border-blue-200',
  [BugStatus.ASSIGNED]: 'bg-purple-100 text-purple-700 border-purple-200',
  [BugStatus.IN_PROGRESS]: 'bg-amber-100 text-amber-700 border-amber-200',
  [BugStatus.FIXED]: 'bg-emerald-100 text-emerald-700 border-emerald-200',
  [BugStatus.CLOSED]: 'bg-slate-100 text-slate-500 border-slate-200',
};

export const PRIORITY_COLORS = {
  [Priority.LOW]: 'bg-gray-100 text-gray-600',
  [Priority.MEDIUM]: 'bg-blue-100 text-blue-600',
  [Priority.HIGH]: 'bg-orange-100 text-orange-600',
  [Priority.CRITICAL]: 'bg-red-100 text-red-600',
};

export const MOCK_USERS: User[] = [
  { id: 'u1', name: 'Alex Admin', email: 'admin@bugtrace.io', role: UserRole.ADMIN, avatar: 'https://picsum.photos/seed/admin/100' },
  { id: 'u2', name: 'Dev David', email: 'david@bugtrace.io', role: UserRole.DEVELOPER, avatar: 'https://picsum.photos/seed/david/100' },
  { id: 'u3', name: 'Sara Tester', email: 'sara@bugtrace.io', role: UserRole.TESTER, avatar: 'https://picsum.photos/seed/sara/100' },
  { id: 'u4', name: 'Mike Dev', email: 'mike@bugtrace.io', role: UserRole.DEVELOPER, avatar: 'https://picsum.photos/seed/mike/100' },
];

export const MOCK_PROJECTS: Project[] = [
  { id: 'p1', name: 'Cloud Dashboard v2', description: 'Next-gen enterprise cloud management portal' },
  { id: 'p2', name: 'Mobile API Gateway', description: 'Core microservice for mobile application requests' },
];

export const INITIAL_BUGS: Bug[] = [
  {
    id: 'B-101',
    title: 'Login button unresponsive on Firefox mobile',
    description: 'When tapping the login button in Firefox mobile, the form does not submit and no error message appears.',
    stepsToReproduce: '1. Open Firefox on Android\n2. Navigate to login page\n3. Tap Login',
    status: BugStatus.NEW,
    priority: Priority.HIGH,
    severity: Severity.MAJOR,
    reporterId: 'u3',
    projectId: 'p1',
    createdAt: Date.now() - 86400000,
    updatedAt: Date.now() - 86400000,
  },
  {
    id: 'B-102',
    title: 'Profile picture upload fails with 500 error',
    description: 'Uploading images larger than 2MB causes the server to return an unhandled internal server error.',
    stepsToReproduce: '1. Go to Profile Settings\n2. Choose image > 2MB\n3. Click Save',
    status: BugStatus.IN_PROGRESS,
    priority: Priority.MEDIUM,
    severity: Severity.MINOR,
    reporterId: 'u3',
    assigneeId: 'u2',
    projectId: 'p1',
    createdAt: Date.now() - 172800000,
    updatedAt: Date.now() - 43200000,
  }
];
