import { apiRequest, apiUpload } from './client'

export type ApplicationDraftRequest = {
  city_home: string
  city_desired: string
  travel_party: 'a' | 'b' | 'c'
  answers: {
    q4: 'a' | 'b' | 'c'
    q5: 'a' | 'b' | 'c'
    q6: 'a' | 'b' | 'c'
    q7: 'a' | 'b' | 'c'
    q8: 'a' | 'b' | 'c'
  }
  review_text: string
}

export type ApplicationResponse = {
  city_home: string
  city_desired: string
  travel_party: 'a' | 'b' | 'c'
  answers: ApplicationDraftRequest['answers']
  review_text: string
  id: number
  status: 'draft' | 'moderation' | 'approved' | 'rejected'
  reviewer_comment?: string
  photos: string[]
  created_at: string
  updated_at: string
}

export async function createApplicationDraft(payload: ApplicationDraftRequest) {
  return apiRequest<ApplicationResponse>('/api/v1/applications/', {
    method: 'POST',
    json: payload,
  })
}

export async function uploadApplicationPhotos(
  applicationId: number,
  files: File[]
) {
  const form = new FormData()
  for (const f of files) form.append('files', f)
  return apiUpload<ApplicationResponse>(
    `/api/v1/applications/${applicationId}/photos`,
    form
  )
}

export async function submitApplication(applicationId: number) {
  return apiRequest<ApplicationResponse>(
    `/api/v1/applications/${applicationId}/submit`,
    { method: 'POST' }
  )
}

export async function getMyApplication() {
  return apiRequest<ApplicationResponse>('/api/v1/applications/me')
}

// Hotels API
export type Hotel = {
  id: number
  name: string
  city: string
  address: string
  cost: number
  guests: number
  rating: number
  created_at: string
  updated_at: string
}

export async function getHotels(isActive: boolean = true) {
  return apiRequest<Hotel[]>(`/api/v1/hotels/?is_active=${isActive}`)
}

export async function getHotel(hotelId: number) {
  return apiRequest<Hotel>(`/api/v1/hotels/${hotelId}`)
}


