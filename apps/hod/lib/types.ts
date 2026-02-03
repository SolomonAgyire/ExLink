export interface Student {
  id: string
  indexNumber: string
  name: string
  email: string
  level: string
  gpa: string
  clearanceStatus: "not_requested" | "pending" | "cleared"
  placementStatus: "none" | "applied" | "placed"
}

export interface ClearanceRequest {
  name: string
  indexNumber: string
  status: "pending" | "approved"
  submitted: string
}
