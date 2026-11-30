export type AppEnv = 'development' | 'staging' | 'production'

export function getAppEnv(): AppEnv {
  const value = process.env.APP_ENV

  if (value === 'development' || value === 'staging' || value === 'production') {
    return value
  }

  throw new Error('APP_ENV must be development, staging or production')
}

export function requireEnv(name: string): string {
  const value = process.env[name]

  if (!value?.trim()) {
    throw new Error(`Missing required environment variable: ${name}`)
  }

  return value
}
