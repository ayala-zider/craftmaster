/**
 * Shared Course interface across Craft Master.
 * Defines the structure of real dynamic courses created by users or loaded from Firebase.
 */
export interface Course {
  id: string
  title: string
  author: string
  category: string
  tags: string[]
  level: string
  duration: string
  image?: string
  alt?: string
  description?: string
  materialsText?: string
  progress?: number
  stars?: number
  rating?: number
  reviewsCount?: number
  lessonsCount?: number
  isEditorsPick?: boolean
  module?: string
  createdAt?: number
}
