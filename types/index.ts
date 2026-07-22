export type OrderStatus = 
  | "draft"
  | "pending_review"
  | "in_progress"
  | "review"
  | "revision_requested"
  | "completed"
  | "cancelled"

export type ContentType = 
  | "blog_post"
  | "landing_page"
  | "product_description"
  | "email_sequence"
  | "social_post"
  | "whitepaper"
  | "case_study"
  | "other"

export interface Profile {
  id: string
  full_name: string | null
  company: string | null
  avatar_url: string | null
  created_at: string
}

export interface Order {
  id: string
  user_id: string
  title: string
  content_type: ContentType
  word_count: number
  status: OrderStatus
  priority: "low" | "medium" | "high" | "urgent"
  target_audience: string | null
  brief: string | null
  keywords: string[] | null
  deadline: string | null
  created_at: string
  updated_at: string
}

export interface OrderStatusHistory {
  id: string
  order_id: string
  status: OrderStatus
  notes: string | null
  created_at: string
}

export interface Notification {
  id: string
  user_id: string
  title: string
  message: string
  is_read: boolean
  created_at: string
}

export interface UserPreferences {
  user_id: string
  email_notifications: boolean
  timezone: string
}
