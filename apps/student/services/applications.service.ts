import type { Application } from "@/lib/types"

export async function getApplications(): Promise<Application[]> {
  return [
    {
      company: "Gold Fields Ghana",
      role: "Mining Engineering Intern",
      status: "interview",
      timeline: { applied: true, hodSigned: true, interview: true },
    },
    {
      company: "AngloGold Ashanti",
      role: "Engineering Intern",
      status: "reviewing",
      timeline: { applied: true, hodSigned: true },
      statusText: "Application is under review.",
      timeAgo: "2 hours ago",
    },
    {
      company: "Newmont",
      role: "Mining Operations Intern",
      status: "rejected",
      statusText: "Thank you for your interest. See feedback.",
    },
  ]
}
