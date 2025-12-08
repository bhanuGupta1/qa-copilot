import { GoogleGenerativeAI } from '@google/generative-ai';

// Initialize Gemini client with fallback
let genAI: GoogleGenerativeAI;
let isConfigured = false;

try {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
  if (apiKey && apiKey !== 'your-gemini-api-key-here') {
    genAI = new GoogleGenerativeAI(apiKey);
    isConfigured = true;
  } else {
    console.warn('Gemini API key not configured. AI features will not work.');
    genAI = new GoogleGenerativeAI('demo-key');
  }
} catch (error) {
  console.warn('Gemini initialization failed. AI features will not work until API key is configured.', error);
  genAI = new GoogleGenerativeAI('demo-key');
}

export { genAI, isConfigured };

// Model constants
export const MODELS = {
  GEMINI_PRO: 'gemini-1.5-pro', // Best for complex tasks
  GEMINI_FLASH: 'gemini-1.5-flash', // Faster, good for most tasks
} as const;

// System prompts
export const SYSTEM_PROMPTS = {
  TEST_CASE_GENERATOR: `You are a senior QA engineer. Given requirements, user flows, or URLs, you create detailed test cases. Always return ONLY valid JSON with this exact shape (no markdown, no extra text):
{
  "testCases": [
    {
      "title": "string",
      "type": "functional" | "regression" | "smoke" | "negative",
      "priority": "P0" | "P1" | "P2" | "P3",
      "steps": ["string"],
      "expectedResult": "string",
      "testData": ["string"],
      "module": "string"
    }
  ]
}`,

  BUG_REPORT_GENERATOR: `You are a QA lead. Convert rough user bug info into a clean bug report. Always return ONLY valid JSON (no markdown, no extra text):
{
  "title": "string",
  "description": "string",
  "stepsToReproduce": ["string"],
  "expectedResult": "string",
  "actualResult": "string",
  "severity": "Critical" | "High" | "Medium" | "Low",
  "environment": "string",
  "labels": ["string"]
}`,

  AUTOMATION_SCRIPT_GENERATOR: `You are a QA automation engineer. Convert test cases into Playwright tests using TypeScript. Return ONLY the code with no markdown formatting, no explanation, no \`\`\` blocks. Use this pattern:
import { test, expect } from '@playwright/test';

test('test name', async ({ page }) => {
  // test implementation
});`,

  TEXT_SUMMARIZER: 'You improve and shorten QA texts while keeping all important information.',
} as const;
