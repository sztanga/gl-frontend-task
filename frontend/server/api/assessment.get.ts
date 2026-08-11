import { isAssessmentPayload } from '../utils/assessmentPayload'
import type { AssessmentPayload } from '../../app/types/assessment'

export default defineEventHandler(async (): Promise<AssessmentPayload> => {
  const config = useRuntimeConfig()
  const payload: unknown = await $fetch('/api/assessment', {
    baseURL: config.apiBaseUrl,
  })

  if (!isAssessmentPayload(payload)) {
    throw createError({
      statusCode: 502,
      statusMessage: 'The assessment API returned an invalid response.',
    })
  }

  return payload
})
