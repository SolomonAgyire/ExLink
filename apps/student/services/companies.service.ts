import type { Company } from "@/lib/types"

export async function getCompanies(): Promise<Company[]> {
  return [
    { name: "Gold Fields Ghana", location: "Tarkwa, Western Region" },
    { name: "AngloGold Ashanti", location: "Obuasi, Ashanti Region" },
    { name: "Ghana Gas", location: "Atuabo, Western Region" },
    { name: "Volta River Authority", location: "Akosombo, Eastern Region" },
    { name: "Ghana National Petroleum Corporation", location: "Accra, Greater Accra" },
    { name: "Tullow Oil Ghana", location: "Accra, Greater Accra" },
    { name: "Newmont Ghana", location: "Ahafo & Akyem" },
  ]
}
