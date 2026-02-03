"use client"

import { useState, type KeyboardEvent } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { X, Linkedin, Globe } from "lucide-react"

interface SkillsPortfolioProps {
  linkedinUrl: string
  portfolioUrl: string
  skills: string[]
  onLinkedinChange: (value: string) => void
  onPortfolioChange: (value: string) => void
  onSkillsChange: (skills: string[]) => void
}

export function SkillsPortfolio({
  linkedinUrl,
  portfolioUrl,
  skills,
  onLinkedinChange,
  onPortfolioChange,
  onSkillsChange,
}: SkillsPortfolioProps) {
  const [skillInput, setSkillInput] = useState("")

  const handleAddSkill = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && skillInput.trim()) {
      e.preventDefault()
      if (!skills.includes(skillInput.trim())) {
        onSkillsChange([...skills, skillInput.trim()])
      }
      setSkillInput("")
    }
  }

  const handleRemoveSkill = (skillToRemove: string) => {
    onSkillsChange(skills.filter((skill) => skill !== skillToRemove))
  }

  return (
    <Card className="border border-border bg-card shadow-sm rounded-lg gap-0 py-0">
      <CardHeader className="pb-1.5 px-3 pt-3 sm:px-3.5 sm:pt-3.5">
        <CardTitle className="text-sm font-semibold tracking-tight text-foreground sm:text-base lg:text-lg">
          Skills & Portfolio
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-2.5 px-3 pb-3 sm:space-y-3 sm:px-3.5 sm:pb-3.5">
        <div className="space-y-1.5">
          <Label htmlFor="linkedin" className="text-sm font-medium text-foreground lg:text-base">
            LinkedIn URL
          </Label>
          <div className="relative">
            <Linkedin className="absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground sm:left-3 sm:h-4 sm:w-4" />
            <Input
              id="linkedin"
              type="url"
              placeholder="https://linkedin.com/in/your-profile"
              value={linkedinUrl}
              onChange={(e) => onLinkedinChange(e.target.value)}
              className="h-8 pl-8 text-sm sm:h-9 sm:pl-10 lg:text-base"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="portfolio" className="text-sm font-medium text-foreground lg:text-base">
            Portfolio Website
          </Label>
          <div className="relative">
            <Globe className="absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground sm:left-3 sm:h-4 sm:w-4" />
            <Input
              id="portfolio"
              type="url"
              placeholder="https://your-portfolio.com"
              value={portfolioUrl}
              onChange={(e) => onPortfolioChange(e.target.value)}
              className="h-8 pl-8 text-sm sm:h-9 sm:pl-10 lg:text-base"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="skills" className="text-sm font-medium text-foreground lg:text-base">
            Skills
          </Label>
          <Input
            id="skills"
            type="text"
            placeholder="Type a skill and press Enter"
            value={skillInput}
            onChange={(e) => setSkillInput(e.target.value)}
            onKeyDown={handleAddSkill}
            className="h-8 text-sm sm:h-9 lg:text-base"
          />
          {skills.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-1.5 sm:gap-2 sm:pt-2">
              {skills.map((skill) => (
                <Badge
                  key={skill}
                  variant="secondary"
                  className="gap-1 pr-1.5 bg-muted text-foreground border border-border text-xs font-medium sm:text-sm"
                >
                  {skill}
                  <button
                    type="button"
                    onClick={() => handleRemoveSkill(skill)}
                    className="ml-1 rounded-full p-0.5 hover:bg-muted-foreground/20 focus:outline-none focus:ring-1 focus:ring-ring"
                    aria-label={`Remove ${skill}`}
                  >
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              ))}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
