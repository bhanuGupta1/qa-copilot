import { Timestamp } from 'firebase/firestore';

// User types
export interface User {
  id: string;
  email: string;
  displayName: string;
  createdAt: Timestamp;
}

// Project types
export interface Project {
  id: string;
  name: string;
  description: string;
  createdBy: string;
  createdAt: Timestamp;
  updatedAt: Timestamp;
  tags?: string[];
}

// Test Case types
export type TestCaseType = 'functional' | 'regression' | 'smoke' | 'negative';
export type TestCasePriority = 'P0' | 'P1' | 'P2' | 'P3';

export interface TestCase {
  id: string;
  title: string;
  type: TestCaseType;
  priority: TestCasePriority;
  steps: string[];
  expectedResult: string;
  testData: string[];
  module: string;
  createdAt: Timestamp;
  createdBy: string;
}

// Bug types
export type BugSeverity = 'Critical' | 'High' | 'Medium' | 'Low';
export type BugStatus = 'Open' | 'In Progress' | 'Resolved' | 'Closed';

export interface Bug {
  id: string;
  title: string;
  description: string;
  stepsToReproduce: string[];
  expectedResult: string;
  actualResult: string;
  severity: BugSeverity;
  environment: string;
  labels: string[];
  status: BugStatus;
  createdAt: Timestamp;
  createdBy: string;
  updatedAt: Timestamp;
}

// Automation Script types
export type AutomationFramework = 'playwright';

export interface AutomationScript {
  id: string;
  name: string;
  framework: AutomationFramework;
  code: string;
  createdAt: Timestamp;
  createdBy: string;
}

// API Request/Response types
export interface GenerateTestCasesRequest {
  projectId: string;
  requirements: string;
  url?: string;
  module?: string;
  userId: string;
}

export interface GenerateTestCasesResponse {
  testCases: TestCase[];
}

export interface GenerateBugRequest {
  projectId: string;
  rawDescription: string;
  severityHint?: string;
  environment?: string;
  userId: string;
}

export interface GenerateBugResponse {
  bug: Bug;
}

export interface GenerateAutomationRequest {
  projectId: string;
  testCaseIds: string[];
  framework: AutomationFramework;
}

export interface GenerateAutomationResponse {
  code: string;
  scriptId?: string;
}

// Dashboard types
export interface DashboardStats {
  totalProjects: number;
  totalTestCases: number;
  totalBugs: number;
  bugsBySeverity: {
    Critical: number;
    High: number;
    Medium: number;
    Low: number;
  };
  testCasesByProject: Array<{
    projectName: string;
    count: number;
  }>;
}
