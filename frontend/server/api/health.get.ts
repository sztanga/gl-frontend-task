interface HealthResponse {
  status: string
}

export default defineEventHandler(async (): Promise<HealthResponse> => {
  const config = useRuntimeConfig()

  return $fetch<HealthResponse>('/api/health', {
    baseURL: config.apiBaseUrl,
  })
})
