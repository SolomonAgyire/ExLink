export type ApplicationStatus = "interview" | "reviewing" | "rejected"

export interface ApplicationTimeline {
  applied: boolean
  hodSigned: boolean
  interview?: boolean
}

export interface Application {
  company: string
  role?: string
  status: ApplicationStatus
  timeline?: ApplicationTimeline
  statusText?: string
  timeAgo?: string
}

export interface Opportunity {
  role: string
  company: string
  department: string
}

export interface Company {
  name: string
  location: string
}
