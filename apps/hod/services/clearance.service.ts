import type { ClearanceRequest } from "@/lib/types"

export async function getRecentClearanceRequests(): Promise<ClearanceRequest[]> {
  return [
    { name: "Kwame Asante", indexNumber: "557878", status: "pending", submitted: "2 hours ago" },
    { name: "Ama Mensah", indexNumber: "558901", status: "approved", submitted: "1 day ago" },
    { name: "Kofi Owusu", indexNumber: "556234", status: "pending", submitted: "1 day ago" },
    { name: "Abena Boateng", indexNumber: "557123", status: "pending", submitted: "2 days ago" },
    { name: "Yaw Adjei", indexNumber: "555678", status: "approved", submitted: "3 days ago" },
  ]
}
