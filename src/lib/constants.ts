export const APP_NAME = 'QA Copilot';
export const APP_DESCRIPTION = 'AI-Powered QA Testing Tool';

export const ROUTES = {
  HOME: '/',
  AUTH: '/auth',
  DASHBOARD: '/app/dashboard',
  PROJECTS: '/app/projects',
  PROJECT_DETAIL: (id: string) => `/app/projects/${id}`,
  BUG_DETAIL: (projectId: string, bugId: string) => `/app/projects/${projectId}/bugs/${bugId}`,
  SETTINGS: '/app/settings',
} as const;

export const TEST_CASE_TYPES = ['functional', 'regression', 'smoke', 'negative'] as const;
export const TEST_CASE_PRIORITIES = ['P0', 'P1', 'P2', 'P3'] as const;

export const BUG_SEVERITIES = ['Critical', 'High', 'Medium', 'Low'] as const;
export const BUG_STATUSES = ['Open', 'In Progress', 'Resolved', 'Closed'] as const;

export const ENVIRONMENTS = [
  'Production',
  'Staging',
  'Development',
  'Web',
  'Mobile',
  'Desktop',
] as const;

export const AUTOMATION_FRAMEWORKS = ['playwright'] as const;

export const SEVERITY_COLORS = {
  Critical: { bg: 'bg-red-100', text: 'text-red-700', border: 'border-red-200' },
  High: { bg: 'bg-orange-100', text: 'text-orange-700', border: 'border-orange-200' },
  Medium: { bg: 'bg-yellow-100', text: 'text-yellow-700', border: 'border-yellow-200' },
  Low: { bg: 'bg-green-100', text: 'text-green-700', border: 'border-green-200' },
} as const;

export const STATUS_COLORS = {
  Open: { bg: 'bg-blue-100', text: 'text-blue-700', border: 'border-blue-200' },
  'In Progress': { bg: 'bg-purple-100', text: 'text-purple-700', border: 'border-purple-200' },
  Resolved: { bg: 'bg-green-100', text: 'text-green-700', border: 'border-green-200' },
  Closed: { bg: 'bg-gray-100', text: 'text-gray-700', border: 'border-gray-200' },
} as const;

export const PRIORITY_COLORS = {
  P0: { bg: 'bg-red-100', text: 'text-red-700' },
  P1: { bg: 'bg-orange-100', text: 'text-orange-700' },
  P2: { bg: 'bg-yellow-100', text: 'text-yellow-700' },
  P3: { bg: 'bg-green-100', text: 'text-green-700' },
} as const;

export const TYPE_COLORS = {
  functional: { bg: 'bg-blue-100', text: 'text-blue-700' },
  regression: { bg: 'bg-purple-100', text: 'text-purple-700' },
  smoke: { bg: 'bg-green-100', text: 'text-green-700' },
  negative: { bg: 'bg-red-100', text: 'text-red-700' },
} as const;

export const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
export const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];

export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 20,
  PAGE_SIZE_OPTIONS: [10, 20, 50, 100],
} as const;

export const DEBOUNCE_DELAY = 300; // ms
export const TOAST_DURATION = 5000; // ms
