import Constants from 'expo-constants';

const extra = Constants.expoConfig?.extra as any;

export const ENV = {
  SUPABASE_URL: extra?.supabaseUrl as string,
  SUPABASE_ANON_KEY: extra?.supabaseAnonKey as string,
  OPENAI_PROXY_URL: extra?.openaiProxyUrl as string,
  ONESIGNAL_APP_ID: extra?.onesignalAppId as string,
  REVENUECAT_KEY: extra?.revenuecatApiKey as string,
};

export function assertEnv() {
  const missing: string[] = [];
  Object.entries(ENV).forEach(([k, v]) => {
    if (!v) missing.push(k);
  });
  if (missing.length) {
    // eslint-disable-next-line no-console
    console.warn('Missing env values:', missing.join(', '));
  }
}
