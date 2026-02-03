export interface Candidate {
  id: number | string
  name: string
  major: string
  level: string
  gpa: string
  isVerified: boolean
  appliedDate: string
  resumeUrl?: string
}
