export interface ResumeReviewMessage {
  id: string
  role: "user" | "bot"
  content: string
  options?: string[]
}

export interface ResumeReviewChat {
  id: string
  title: string
  messages: ResumeReviewMessage[]
}

export const RESUME_REVIEW_USER_NAME = "Solomon"

export const getInitialResumeReviewMessage = (): ResumeReviewMessage => ({
  id: "initial",
  role: "bot",
  content: `Hi ${RESUME_REVIEW_USER_NAME}, are you looking to review your resume generally or for a specific company you are applying for?`,
  options: ["General", "Specific"],
})

export function createNewResumeReviewChat(): ResumeReviewChat {
  const initial = getInitialResumeReviewMessage()
  return {
    id: String(Date.now()),
    title: "",
    messages: [{ ...initial, id: String(Date.now()) }],
  }
}
