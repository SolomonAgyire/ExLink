import type { Candidate } from "@/lib/types"

export async function getCandidates(): Promise<Candidate[]> {
  return [
    { id: 1, name: "Kwame Asante", major: "Mining Engineering", level: "300", gpa: "3.5", isVerified: true, appliedDate: "2 hours ago" },
    { id: 2, name: "Abena Mensah", major: "Mining Engineering", level: "400", gpa: "3.7", isVerified: true, appliedDate: "1 day ago" },
    { id: 3, name: "Kofi Boateng", major: "Mining Engineering", level: "300", gpa: "3.2", isVerified: true, appliedDate: "2 days ago" },
  ]
}
