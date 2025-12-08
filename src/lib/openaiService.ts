import { genAI, MODELS, SYSTEM_PROMPTS, isConfigured } from './gemini';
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
 * Generate test cases from requirements using Gemini
 */
export async function generateTestCases(input: TestCaseInput): Promise<Omit<TestCase, 'id' | 'createdAt' | 'createdBy'>[]> {
  if (!isConfigured) {
    throw new Error('Gemini API key not configured. Please add VITE_GEMINI_API_KEY to your .env.local file.');
  }

  try {
    const model = genAI.getGenerativeModel({ model: MODELS.GEMINI_FLASH });
    
    const userPrompt = `Requirements: ${input.requirements}${
      input.url ? `\nURL: ${input.url}` : ''
    }${input.module ? `\nModule: ${input.module}` : ''}`;

    const prompt = `${SYSTEM_PROMPTS.TEST_CASE_GENERATOR}\n\n${userPrompt}`;
    
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const content = response.text();
    
    if (!content) {
      throw new Error('No response from Gemini');
    }

    // Clean up response (remove markdown code blocks if present)
    let cleanContent = content.trim();
    if (cleanContent.startsWith('```json')) {
      cleanContent = cleanContent.replace(/```json\n?/g, '').replace(/```\n?/g, '');
    } else if (cleanContent.startsWith('```')) {
      cleanContent = cleanContent.replace(/```\n?/g, '');
    }

    // Parse JSON response
    const parsed = JSON.parse(cleanContent);
    
    if (!parsed.testCases || !Array.isArray(parsed.testCases)) {
      throw new Error('Invalid response format from Gemini');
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
    if (error instanceof Error) {
      throw new Error(`Failed to generate test cases: ${error.message}`);
    }
    throw new Error('Failed to generate test cases. Please try again.');
  }
}

/**
 * Generate bug report from raw description using Gemini
 */
export async function generateBugReport(input: BugInput): Promise<Omit<Bug, 'id' | 'createdAt' | 'createdBy' | 'updatedAt' | 'status'>> {
  if (!isConfigured) {
    throw new Error('Gemini API key not configured. Please add VITE_GEMINI_API_KEY to your .env.local file.');
  }

  try {
    const model = genAI.getGenerativeModel({ model: MODELS.GEMINI_FLASH });
    
    const userPrompt = `Raw bug description: ${input.rawDescription}${
      input.severityHint ? `\nSeverity hint: ${input.severityHint}` : ''
    }${input.environment ? `\nEnvironment: ${input.environment}` : ''}`;

    const prompt = `${SYSTEM_PROMPTS.BUG_REPORT_GENERATOR}\n\n${userPrompt}`;
    
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const content = response.text();
    
    if (!content) {
      throw new Error('No response from Gemini');
    }

    // Clean up response
    let cleanContent = content.trim();
    if (cleanContent.startsWith('```json')) {
      cleanContent = cleanContent.replace(/```json\n?/g, '').replace(/```\n?/g, '');
    } else if (cleanContent.startsWith('```')) {
      cleanContent = cleanContent.replace(/```\n?/g, '');
    }

    // Parse JSON response
    const parsed: OpenAIBug = JSON.parse(cleanContent);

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
    if (error instanceof Error) {
      throw new Error(`Failed to generate bug report: ${error.message}`);
    }
    throw new Error('Failed to generate bug report. Please try again.');
  }
}

/**
 * Generate Playwright automation script from test cases using Gemini
 */
export async function generateAutomationScript(input: AutomationInput): Promise<string> {
  if (!isConfigured) {
    throw new Error('Gemini API key not configured. Please add VITE_GEMINI_API_KEY to your .env.local file.');
  }

  try {
    const model = genAI.getGenerativeModel({ model: MODELS.GEMINI_PRO });
    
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
    const prompt = `${SYSTEM_PROMPTS.AUTOMATION_SCRIPT_GENERATOR}\n\n${userPrompt}`;
    
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const content = response.text();
    
    if (!content) {
      throw new Error('No response from Gemini');
    }

    // Clean up response (remove markdown code blocks)
    let cleanContent = content.trim();
    if (cleanContent.startsWith('```typescript') || cleanContent.startsWith('```ts')) {
      cleanContent = cleanContent.replace(/```(typescript|ts)\n?/g, '').replace(/```\n?$/g, '');
    } else if (cleanContent.startsWith('```')) {
      cleanContent = cleanContent.replace(/```\n?/g, '');
    }

    return cleanContent.trim();
  } catch (error) {
    console.error('Error generating automation script:', error);
    if (error instanceof Error) {
      throw new Error(`Failed to generate automation script: ${error.message}`);
    }
    throw new Error('Failed to generate automation script. Please try again.');
  }
}

/**
 * Summarize or rewrite text using Gemini Flash
 */
export async function summarizeText(input: string): Promise<string> {
  if (!isConfigured) {
    throw new Error('Gemini API key not configured. Please add VITE_GEMINI_API_KEY to your .env.local file.');
  }

  try {
    const model = genAI.getGenerativeModel({ model: MODELS.GEMINI_FLASH });
    
    const prompt = `${SYSTEM_PROMPTS.TEXT_SUMMARIZER}\n\nMake this bug description shorter but clear: ${input}`;
    
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const content = response.text();
    
    if (!content) {
      throw new Error('No response from Gemini');
    }

    return content.trim();
  } catch (error) {
    console.error('Error summarizing text:', error);
    if (error instanceof Error) {
      throw new Error(`Failed to summarize text: ${error.message}`);
    }
    throw new Error('Failed to summarize text. Please try again.');
  }
}
