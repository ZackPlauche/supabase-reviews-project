import type { Review } from '~/types'

export const useReviews = () => {
  const supabase = useSupabase()

  const createReview = async (reviewData: Omit<Review, 'id' | 'createdAt'>) => {
    const { data, error } = await supabase
      .from('reviews')
      .insert({
        service_id: reviewData.serviceId,
        author: reviewData.author,
        rating: reviewData.rating,
        comment: reviewData.comment,
        image_urls: reviewData.imageUrls || []
      })
      .select()
      .single()

    if (error) {
      throw new Error(`Failed to create review: ${error.message}`)
    }

    return {
      id: data.id,
      serviceId: data.service_id,
      author: data.author,
      rating: data.rating,
      comment: data.comment,
      imageUrls: Array.isArray(data.image_urls) ? data.image_urls : (data.image_urls ? [data.image_urls] : []),
      createdAt: data.created_at
    } as Review
  }

  const getReviewsByServiceId = async (serviceId: string) => {
    const { data, error } = await supabase
      .from('reviews')
      .select('*')
      .eq('service_id', serviceId)
      .order('created_at', { ascending: false })

    if (error) {
      throw new Error(`Failed to fetch reviews: ${error.message}`)
    }

    return (data || []).map(review => ({
      id: review.id,
      serviceId: review.service_id,
      author: review.author,
      rating: review.rating,
      comment: review.comment,
      imageUrls: Array.isArray(review.image_urls) ? review.image_urls : (review.image_urls ? [review.image_urls] : []),
      createdAt: review.created_at
    })) as Review[]
  }

  const getAllReviews = async () => {
    const { data, error } = await supabase
      .from('reviews')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) {
      throw new Error(`Failed to fetch reviews: ${error.message}`)
    }

    return (data || []).map(review => ({
      id: review.id,
      serviceId: review.service_id,
      author: review.author,
      rating: review.rating,
      comment: review.comment,
      imageUrls: Array.isArray(review.image_urls) ? review.image_urls : (review.image_urls ? [review.image_urls] : []),
      createdAt: review.created_at
    })) as Review[]
  }

  const getAverageRating = async (serviceId: string) => {
    const { data, error } = await supabase
      .from('reviews')
      .select('rating')
      .eq('service_id', serviceId)

    if (error) {
      throw new Error(`Failed to calculate average rating: ${error.message}`)
    }

    if (!data || data.length === 0) return 0

    const sum = data.reduce((acc, r) => acc + r.rating, 0)
    return sum / data.length
  }

  const deleteReview = async (id: string) => {
    const { error } = await supabase
      .from('reviews')
      .delete()
      .eq('id', id)

    if (error) {
      throw new Error(`Failed to delete review: ${error.message}`)
    }

    return true
  }

  return {
    createReview,
    getReviewsByServiceId,
    getAllReviews,
    getAverageRating,
    deleteReview
  }
}
