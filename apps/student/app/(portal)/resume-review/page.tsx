"use client"

import { useState, useRef, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Send, Bot, User, Plus, MessageSquare } from "lucide-react"
import { cn } from "@/lib/utils"
import {
  createNewResumeReviewChat,
  type ResumeReviewChat,
  type ResumeReviewMessage,
} from "@/lib/resume-review"

export default function ResumeReviewPage() {
  const [chats, setChats] = useState<ResumeReviewChat[]>(() => [createNewResumeReviewChat()])
  const [currentChatId, setCurrentChatId] = useState<string | null>(null)
  const [input, setInput] = useState("")
  const [loading, setLoading] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)
  const inputWrapRef = useRef<HTMLDivElement>(null)

  const currentChat = currentChatId
    ? chats.find((c) => c.id === currentChatId)
    : chats[0]
  const messages = currentChat?.messages ?? []

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages, loading])

  useEffect(() => {
    const wrap = inputWrapRef.current
    const ta = wrap?.querySelector("textarea")
    if (!ta) return
    ta.style.height = "auto"
    ta.style.height = `${Math.min(ta.scrollHeight, 240)}px`
  }, [input])

  const updateCurrentChatMessages = (updater: (prev: ResumeReviewMessage[]) => ResumeReviewMessage[]) => {
    if (!currentChat) return
    setChats((prev) =>
      prev.map((c) =>
        c.id === currentChat.id ? { ...c, messages: updater(c.messages) } : c
      )
    )
  }

  const addBotMessage = (content: string, options?: string[]) => {
    updateCurrentChatMessages((prev) => [
      ...prev,
      {
        id: String(Date.now()),
        role: "bot",
        content,
        options,
      },
    ])
  }

  const handleOption = (option: string) => {
    updateCurrentChatMessages((prev) => [
      ...prev,
      { id: String(Date.now()), role: "user", content: option },
    ])
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      if (option === "General" || option === "Specific") {
        addBotMessage(
          "Awesome, should I review your resume from your profile or you can also copy and paste the content here.",
          ["From my profile", "I'll paste content"]
        )
      } else if (option === "From my profile") {
        addBotMessage(
          "I've pulled your resume from your profile. I'll review it and get back with feedback in a moment. You can also paste or type any section you want me to focus on below."
        )
      } else if (option === "I'll paste content") {
        addBotMessage(
          "No problem. Paste your resume text in the box below and send it, and I'll review it for you."
        )
      }
    }, 800)
  }

  const lastMessage = messages[messages.length - 1]
  const hasPendingOptions =
    lastMessage?.role === "bot" &&
    lastMessage?.options &&
    lastMessage.options.length > 0
  const inputDisabled = hasPendingOptions || loading

  const handleSend = () => {
    const text = input.trim()
    if (!text) return
    setInput("")
    updateCurrentChatMessages((prev) => [
      ...prev,
      { id: String(Date.now()), role: "user", content: text },
    ])
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      addBotMessage(
        "Thanks for sharing that. I've noted the content and will include it in my review. Is there anything else you'd like me to look at, or should I summarize my feedback?"
      )
    }, 1000)
  }

  const handleNewChat = () => {
    const newChat = createNewResumeReviewChat()
    setChats((prev) => [newChat, ...prev])
    setCurrentChatId(newChat.id)
    setInput("")
  }

  const handleSelectChat = (id: string) => {
    setCurrentChatId(id)
    setInput("")
  }

  return (
    <div className="flex-1 flex flex-col p-4 sm:p-5 lg:p-6 min-h-0">
      <div className="flex-1 flex gap-4 min-h-0 max-w-5xl mx-auto w-full">
        {/* Left sidebar: New chat + history */}
        <aside className="hidden sm:flex w-64 shrink-0 flex-col border border-border rounded-xl bg-card overflow-hidden">
          <div className="p-2 border-b border-border shrink-0">
            <Button
              variant="outline"
              size="sm"
              className="w-full justify-start gap-2 rounded-lg font-medium"
              onClick={handleNewChat}
            >
              <Plus className="h-4 w-4 shrink-0" />
              New chat
            </Button>
          </div>
          <div className="flex-1 min-h-0 overflow-y-auto p-2">
            <p className="px-2 py-1.5 text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Chat history
            </p>
            <nav className="space-y-0.5 mt-1">
              {chats.map((chat, index) => (
                <button
                  key={chat.id}
                  type="button"
                  onClick={() => handleSelectChat(chat.id)}
                  className={cn(
                    "w-full text-left rounded-lg px-3 py-2.5 text-sm font-medium transition-colors flex items-center gap-2",
                    currentChat?.id === chat.id
                      ? "bg-sidebar-accent text-sidebar-accent-foreground"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  )}
                >
                  <MessageSquare className="h-4 w-4 shrink-0 opacity-70" />
                  <span className="truncate flex-1">History {index + 1}</span>
                </button>
              ))}
            </nav>
          </div>
        </aside>

        {/* Main chat container */}
        <div className="flex-1 flex flex-col min-h-0 min-w-0">
          <Card className="flex-1 flex flex-col min-h-[320px] border border-border bg-card shadow-sm rounded-xl overflow-hidden">
            <CardContent className="flex-1 flex flex-col min-h-0 p-0 overflow-hidden">
              <div className="flex-1 min-h-0 overflow-y-auto p-4 sm:p-5 space-y-5">
                {messages.map((m) => (
                  <div key={m.id} className="space-y-2">
                    <div
                      className={cn(
                        "flex gap-2",
                        m.role === "user" ? "justify-end" : "justify-start"
                      )}
                    >
                      {m.role === "bot" && (
                        <div className="shrink-0 flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-primary">
                          <Bot className="h-4 w-4" />
                        </div>
                      )}
                      <div
                        className={cn(
                          "max-w-[85%] rounded-xl px-4 py-3 text-sm shadow-sm",
                          m.role === "user"
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted text-foreground"
                        )}
                      >
                        <p className="whitespace-pre-wrap leading-relaxed">{m.content}</p>
                      </div>
                      {m.role === "user" && (
                        <div className="shrink-0 flex h-9 w-9 items-center justify-center rounded-full bg-muted">
                          <User className="h-4 w-4 text-muted-foreground" />
                        </div>
                      )}
                    </div>
                    {m.role === "bot" && m.options && m.options.length > 0 && (
                      <div className="flex flex-wrap gap-2 pl-11 justify-start">
                        {m.options.map((opt) => (
                          <Button
                            key={opt}
                            variant="outline"
                            size="sm"
                            disabled={loading}
                            className="rounded-lg border-border font-medium shadow-sm"
                            onClick={() => handleOption(opt)}
                          >
                            {opt}
                          </Button>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
                {loading && (
                  <div className="flex gap-2 justify-start">
                    <div className="shrink-0 flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <Bot className="h-4 w-4" />
                    </div>
                    <div className="rounded-xl bg-muted px-4 py-3 text-sm text-muted-foreground shadow-sm">
                      <span className="inline-flex gap-1">
                        <span className="animate-pulse">.</span>
                        <span className="animate-pulse delay-75">.</span>
                        <span className="animate-pulse delay-150">.</span>
                      </span>
                    </div>
                  </div>
                )}
                <div ref={bottomRef} />
              </div>

              <div className="shrink-0 border-t border-border p-3 sm:p-4 bg-muted/20">
                <div ref={inputWrapRef} className="flex gap-2 items-end">
                  <Textarea
                    placeholder="Type or paste resume content..."
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && !e.shiftKey) {
                        e.preventDefault()
                        handleSend()
                      }
                    }}
                    disabled={inputDisabled}
                    className="flex-1 min-h-10 max-h-[240px] overflow-y-auto resize-none rounded-lg border-border py-2.5 text-sm"
                    rows={1}
                  />
                  <Button
                    size="icon"
                    onClick={handleSend}
                    disabled={!input.trim() || inputDisabled}
                    className="shrink-0 rounded-lg h-10 w-10"
                  >
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
