import type { Opportunity } from "@/lib/types"

export async function getOpportunities(): Promise<Opportunity[]> {
  return [
    { role: "Mining Engineering Intern", company: "Gold Fields Ghana", department: "Mining" },
    { role: "Geology Intern", company: "AngloGold Ashanti", department: "Geology" },
    { role: "Environmental Compliance Intern", company: "Ghana Gas", department: "Environmental" },
    { role: "Mine Planning Intern", company: "Newmont", department: "Mining" },
    { role: "Mineral Processing Intern", company: "Volta River Authority", department: "Mining" },
    { role: "Geotechnical Engineering Intern", company: "Ghana National Petroleum", department: "Geology" },
    { role: "Safety & Health Intern", company: "Tullow Oil Ghana", department: "Mining" },
    { role: "Mining Operations Intern", company: "Gold Fields Ghana", department: "Mining" },
  ]
}
