export type Priority = 'low' | 'high' | 'completed'

export interface TaskCard {
  id: string
  title: string
  priority: Priority
  description?: string
  images?: string[]
  imageLayout?: 'single' | 'duo'
  comments: number
  files: number
  members: string[]
}

export interface Column {
  id: string
  title: string
  accent: string
  tasks: TaskCard[]
}
