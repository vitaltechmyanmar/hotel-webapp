const readPublicValue = (name: string, fallback = ''): string => {
  const value = import.meta.env[name]
  if (typeof value !== 'string') return fallback
  return value.trim()
}

export const publicConfig = {
  environment: readPublicValue('VITE_APP_ENV', 'development'),
  apiOrigin: readPublicValue('VITE_API_ORIGIN'),
  paymentOrigin: readPublicValue('VITE_PAYMENT_ORIGIN'),
} as const

export const assertPublicConfiguration = (): void => {
  const unsafeKey = Object.keys(import.meta.env).find(
    (key) => key.startsWith('VITE_') && /(secret|token|password|private|credential)/i.test(key),
  )

  if (unsafeKey) {
    throw new Error(`Public configuration must not expose sensitive value: ${unsafeKey}`)
  }
}
