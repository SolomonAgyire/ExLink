"use client"

import { useState } from "react"
import { ProfileHeader } from "@/components/profile-header"
import { IdentityCard } from "@/components/identity-card"
import { ResumeSection } from "@/components/resume-section"
import { SkillsPortfolio } from "@/components/skills-portfolio"

export default function ProfilePage() {
  const [hasChanges, setHasChanges] = useState(false)
  const [linkedinUrl, setLinkedinUrl] = useState("")
  const [portfolioUrl, setPortfolioUrl] = useState("")
  const [skills, setSkills] = useState<string[]>(["Python", "React", "Data Analysis"])

  const handleSave = () => {
    setHasChanges(false)
  }

  const handleFieldChange = () => {
    setHasChanges(true)
  }

  return (
    <div className="flex-1 p-4 sm:p-5 lg:p-6">
      <div className="mx-auto max-w-4xl space-y-4 sm:space-y-5">
        <ProfileHeader hasChanges={hasChanges} onSave={handleSave} />

        <div className="grid gap-4 sm:gap-5 lg:grid-cols-2 lg:gap-6">
          {/* Left: identity (read-only university data) */}
          <div className="space-y-4 sm:space-y-5">
            <IdentityCard />
          </div>

          {/* Right: editable sections stacked */}
          <div className="space-y-4 sm:space-y-5">
            <ResumeSection onUpload={handleFieldChange} />
            <SkillsPortfolio
              linkedinUrl={linkedinUrl}
              portfolioUrl={portfolioUrl}
              skills={skills}
              onLinkedinChange={(value) => {
                setLinkedinUrl(value)
                handleFieldChange()
              }}
              onPortfolioChange={(value) => {
                setPortfolioUrl(value)
                handleFieldChange()
              }}
              onSkillsChange={(newSkills) => {
                setSkills(newSkills)
                handleFieldChange()
              }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
