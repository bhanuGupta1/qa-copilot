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
      model: MODELS.GPT_4_1,
      messages: [
        { role: 'system', content: SYSTEM_PROMPTS.BUG_REPORT_GENERATOR },
        { role: 'user', content: userPrompt },
      ],
      temperature: 0.7,
      max_tokens: 1500,
    });

    const content = response.choices[0]?.message?.content;
    if (!content) {
      throw new Error('No response from OpenAI');
    }

    // Parse JSON response
    const parsed: OpenAIBug = JSON.parse(content);

    return {
      title: parsed.title,
      description: parsed.description,
      stepsToReproduce: parsed.stepsToReproduce,
      expectedResult: parsed.expectedResult,
      actualResult: parsed.actualResult,
      severity: parsed.severity,
      environment: parsed.environment || input.environment || 'Not specified',
      labels: parsed.labels || [],
    };
  } catch (error) {
    console.error('Error generating bug report:', error);
    throw new Error('Failed to generate bug report. Please try again.');
  }
}

/**
 * Generate Playwright automation script from test cases using GPT-4.1
 */
export async function generateAutomationScript(input: AutomationInput): Promise<string> {
  try {
    const testCasesJson = JSON.stringify(
      input.testCases.map(tc => ({
        title: tc.title,
        steps: tc.steps,
        expectedResult: tc.expectedResult,
        testData: tc.testData,
      })),
      null,
      2
    );

    const userPrompt = `Generate Playwright tests for the following test cases:\n\n${testCasesJson}`;

    const response = await openai.chat.completions.create({
      model: MODELS.GPT_4_1,
      messages: [
        { role: 'system', content: SYSTEM_PROMPTS.AUTOMATION_SCRIPT_GENERATOR },
        { role: 'user', content: userPrompt },
      ],
      temperature: 0.5,
      max_tokens: 3000,
    });

    const content = response.choices[0]?.message?.content;
    if (!content) {
      throw new Error('No response from OpenAI');
    }

    return content.trim();
  } catch (error) {
    console.error('Error generating automation script:', error);
    throw new Error('Failed to generate automation script. Please try again.');
  }
}

/**
 * Summarize or rewrite text using GPT-4o-mini
 */
export async function summarizeText(input: string): Promise<string> {
  try {
    const response = await openai.chat.completions.create({
      model: MODELS.GPT_4O_MINI,
      messages: [
        { role: 'system', content: SYSTEM_PROMPTS.TEXT_SUMMARIZER },
        { role: 'user', content: `Make this bug description shorter but clear: ${input}` },
      ],
      temperature: 0.5,
      max_tokens: 500,
    });

    const content = response.choices[0]?.message?.content;
    if (!content) {
      throw new Error('No response from OpenAI');
    }

    return content.trim();
  } catch (error) {
    console.error('Error summarizing text:', error);
    throw new Error('Failed to summarize text. Please try again.');
  }
}
