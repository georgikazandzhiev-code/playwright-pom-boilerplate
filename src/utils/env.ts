/**
 * Read a required environment variable or throw with a clear message.
 * @param name - Environment variable name.
 * @returns Non-empty string value.
 */
export const requiredEnv = (name: string): string => {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required env var: ${name}. Add it to your .env file (see .env.example).`);
  }
  return value;
};
