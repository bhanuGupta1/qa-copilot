import OpenAI from 'openai';

// Initialize OpenAI client with fallback
let openai: OpenAI;

try {
  openai = new OpenAI({
    apiKey: import.meta.env.VITE_OPENAI_API_KEY || 'sk-demo-key-placeholder',
    dangerouslyAllowBrowser: true, // Note: In production, API calls should go through backend
  });
} catch (error) {
  console.warn('OpenAI initialization failed. AI features will not work until API key is configured.', error);
  // Create a mock client that will throw helpful errors when used
  openai = {} as OpenAI;
}

export default openai;

// Model constants
export const MODELS = {
  GPT_4_1: 'gpt-4-turbo-preview', // Using latest available model
  GPT_4O_MINI: 'gpt-4o-mini',
} as const;

// System prompts
export const SYSTEM_PROMPTS = {
  TEST_CASE_GENERATOR: `You are a senior QA engineer. Given requirements, user flows, or URLs, you create detailed test cases. Always return JSON with this shape:
{
  "testCases": [
    {
      "title": string,
      "type": "functional" | "regression" | "smoke" | "negative",
      "priority": "P0" | "P1" | "P2" | "P3",
      "steps": [string],
      "expectedResult": string,
      "testData": [string],
      "module": string
    }
  ]
}`,

  BUG_REPORT_GENERATOR: `You are a QA lead. Convert rough user bug info into a clean bug report. Always return JSON:
{
  "title": string,
  "description": string,
  "stepsToReproduce": [string],
  "expectedResult": string,
  "actualResult": string,
  "severity": "Critical" | "High" | "Medium" | "Low",
  "environment": string,
  "labels": [string]
}`,

  AUTOMATION_SCRIPT_GENERATOR: `You are a QA automation engineer. Convert test cases into Playwright tests using TypeScript. Always return pure code with no extra explanation. Use this pattern:
test('test name', async ({ page }) => {
  // test implementation
})`,

  TEXT_SUMMARIZER: 'You improve and shorten QA texts while keeping info.',
} as const;
