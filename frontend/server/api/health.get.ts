import type { HealthPayload } from '../../shared/types'

export default defineEventHandler(async (): Promise<HealthPayload> => {
  const config = useRuntimeConfig()

  return $fetch<HealthPayload>('/api/health', {
    baseURL: config.apiBaseUrl,
  })
})
