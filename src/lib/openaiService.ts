import openai, { MODELS, SYSTEM_PROMPTS } from './openai';
import type { TestCase, Bug, TestCaseType, TestCasePriority, BugSeverity } from '@/types';

// Input types for OpenAI functions
export interface TestCaseInput {
  requirements: string;
  url?: string;
  module?: string;
}

export interface BugInput {
  rawDescription: string;
  severityHint?: string;
  environment?: string;
}

export interface AutomationInput {
  testCases: TestCase[];
  framework: 'playwright';
}

// OpenAI response types
interface OpenAITestCase {
  title: string;
  type: TestCaseType;
  priority: TestCasePriority;
  steps: string[];
  expectedResult: string;
  testData: string[];
  module: string;
}

interface OpenAIBug {
  title: string;
  description: string;
  stepsToReproduce: string[];
  expectedResult: string;
  actualResult: string;
  severity: BugSeverity;
  environment: string;
  labels: string[];
}

/**
 * Generate test cases from requirements using GPT-4.1
 */
export async function generateTestCases(input: TestCaseInput): Promise<Omit<TestCase, 'id' | 'createdAt' | 'createdBy'>[]> {
  try {
    const userPrompt = `Requirements: ${input.requirements}${
      input.url ? `\nURL: ${input.url}` : ''
    }${input.module ? `\nModule: ${input.module}` : ''}`;

    const response = await openai.chat.completions.create({
      model: MODELS.GPT_4_1,
      messages: [
        { role: 'system', content: SYSTEM_PROMPTS.TEST_CASE_GENERATOR },
        { role: 'user', content: userPrompt },
      ],
      temperature: 0.7,
      max_tokens: 2000,
    });

    const content = response.choices[0]?.message?.content;
    if (!content) {
      throw new Error('No response from OpenAI');
    }

    // Parse JSON response
    const parsed = JSON.parse(content);
    
    if (!parsed.testCases || !Array.isArray(parsed.testCases)) {
      throw new Error('Invalid response format from OpenAI');
    }

    return parsed.testCases.map((tc: OpenAITestCase) => ({
      title: tc.title,
      type: tc.type,
      priority: tc.priority,
      steps: tc.steps,
      expectedResult: tc.expectedResult,
      testData: tc.testData,
      module: tc.module || input.module || 'General',
    }));
  } catch (error) {
    console.error('Error generating test cases:', error);
    throw new Error('Failed to generate test cases. Please try again.');
  }
}

/**
 * Generate bug report from raw description using GPT-4.1
 */
export async function generateBugReport(input: BugInput): Promise<Omit<Bug, 'id' | 'createdAt' | 'createdBy' | 'updatedAt' | 'status'>> {
  try {
    const userPrompt = `Raw bug description: ${input.rawDescription}${
      input.severityHint ? `\nSeverity hint: ${input.severityHint}` : ''
    }${input.environment ? `\nEnvironment: ${input.environment}` : ''}`;

    const response = await openai.chat.completions.create({
