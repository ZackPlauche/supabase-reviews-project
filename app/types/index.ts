export interface Service {
  id: string
  name: string
  description: string
  category?: string
  imageUrl?: string
  createdAt: string
  updatedAt: string
}

export interface Review {
  id: string
  serviceId: string
  author: string
  rating: number
  comment: string
  imageUrls?: string[]
  createdAt: string
}


