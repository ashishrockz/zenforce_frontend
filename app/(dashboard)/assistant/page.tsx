"use client";

import { useState } from "react";
import { Button, cn } from "@heroui/react";
import { PageHeader } from "@/components/layout/PageHeader";
import { ChatMessage } from "@/components/assistant/ChatMessage";
import { ChatInput } from "@/components/assistant/ChatInput";
import type { ChatMessageData } from "@/components/assistant/ChatMessage";

const SEED_MESSAGES: ChatMessageData[] = [
  {
    id: "m1",
    role: "assistant",
    content: "Hi Priya! 👋 I'm your Zenforce AI assistant. I can help you:\n\n• Check leave balances and apply for leave\n• Look up team attendance or employee info\n• Summarise sprint progress or goal status\n• Draft announcements or reports\n\nWhat would you like to do today?",
    createdAt: new Date(Date.now() - 120_000).toISOString(),
  },
  {
    id: "m2",
    role: "user",
    content: "How many casual leaves do I have left?",
    createdAt: new Date(Date.now() - 90_000).toISOString(),
  },
  {
    id: "m3",
    role: "assistant",
    content: "You have **3 casual leave days** remaining for FY 2026.\n\nYour full balance:\n• Used: 2 days\n• Pending: 1 day (Jun 30)\n• Remaining: 3 days (out of 6 total)",
    toolEvents: [
      { toolName: "get_leave_balance", status: "success", summary: "casual: 3 days remaining" },
    ],
    createdAt: new Date(Date.now() - 85_000).toISOString(),
  },
  {
    id: "m4",
    role: "user",
    content: "Who is on leave today?",
    createdAt: new Date(Date.now() - 60_000).toISOString(),
  },
  {
    id: "m5",
    role: "assistant",
    content: "Today (Jun 21, 2026), the following employees are on leave:\n\n1. **Divya Nair** — Annual Leave\n2. **Sunita Rao** — Annual Leave\n\nAdditionally, **Priya Sharma** (that's you!) has a pending leave request for Jun 25.",
    toolEvents: [
      { toolName: "list_attendance", status: "success", summary: "2 employees on leave today" },
    ],
    createdAt: new Date(Date.now() - 55_000).toISOString(),
  },
];

const SUGGESTED_PROMPTS = [
  "Apply for leave next Monday",
  "Show me Sprint 12 progress",
  "Who has pending approvals?",
  "Summarise Q2 goal status",
  "Draft a team announcement",
];

export default function AssistantPage() {
  const [messages, setMessages] = useState<ChatMessageData[]>(SEED_MESSAGES);
  const [isLoading, setIsLoading] = useState(false);

  async function handleSend(text: string) {
    const userMsg: ChatMessageData = {
      id: `m${Date.now()}`,
      role: "user",
      content: text,
      createdAt: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setIsLoading(true);

    await new Promise((r) => setTimeout(r, 1200));

    const aiMsg: ChatMessageData = {
      id: `m${Date.now()}_ai`,
      role: "assistant",
      content: `I received your message: "${text}"\n\nThis is a mock response — the live backend will connect to the Anthropic API and execute real tool calls against your tenant's data.`,
      createdAt: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, aiMsg]);
    setIsLoading(false);
  }

  return (
    <div className="flex h-full flex-col">
      <PageHeader
        title="AI Assistant"
        subtitle="Ask anything or give a command — powered by Claude"
        breadcrumb={[{ label: "Workspace" }, { label: "AI Assistant" }]}
        actions={
          <Button variant="ghost" onPress={() => setMessages([])}>
            Clear chat
          </Button>
        }
      />

      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-4 py-6 space-y-4">
          {messages.map((msg) => (
            <ChatMessage
              key={msg.id}
              message={msg}
              userName="Priya"
            />
          ))}
          {isLoading && (
            <div className="flex gap-3">
              <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs font-bold">
                AI
              </div>
              <div className="flex items-center gap-1 rounded-2xl rounded-tl-sm bg-muted px-4 py-3">
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    className="h-2 w-2 rounded-full bg-muted-foreground opacity-60 animate-bounce"
                    style={{ animationDelay: `${i * 150}ms` }}
                  />
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Suggested prompts */}
        {messages.length <= SEED_MESSAGES.length && (
          <div className="px-4 pb-2 flex flex-wrap gap-2">
            {SUGGESTED_PROMPTS.map((p) => (
              <button
                key={p}
                onClick={() => handleSend(p)}
                className="rounded-full border border-border bg-background px-3 py-1.5 text-xs text-muted-foreground hover:border-primary hover:text-primary transition-colors"
              >
                {p}
              </button>
            ))}
          </div>
        )}

        {/* Input */}
        <div className="border-t border-border bg-background px-4 py-3">
          <ChatInput
            onSend={handleSend}
            isLoading={isLoading}
            placeholder="Ask anything — 'apply leave', 'show sprint status', 'who's absent today'…"
          />
        </div>
      </div>
    </div>
  );
}
