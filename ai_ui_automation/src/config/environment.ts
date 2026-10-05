export interface EnvironmentConfig {
  baseUrl: string;
  apiUrl?: string;
}

const environments: Record<string, EnvironmentConfig> = {
  dev: {
    baseUrl: 'https://staging-apps.abacus.ai/chatllm',
    apiUrl: 'https://api.facebook.com'
  },
  qa: {
    baseUrl: 'https://qa.facebook.com',
    apiUrl: 'https://api.facebook.com'
  },
  prod: {
    baseUrl: 'https://staging-apps.abacus.ai/chatllm',
    apiUrl: 'https://api.facebook.com'
  }
};

export function getEnvironment(): EnvironmentConfig {
  const env = process.env.ENV || 'prod';
  return environments[env] || environments.dev;
}

export const config = getEnvironment();
