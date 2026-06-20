import { Avatar, cn } from "@heroui/react";

export type MessageRole = "user" | "assistant" | "tool";

export interface ToolEvent {
  toolName: string;
  status: "success" | "error";
  summary?: string;
}

export interface ChatMessageData {
  id: string;
  role: MessageRole;
  content: string;
  toolEvents?: ToolEvent[];
  createdAt?: string;
}

interface ChatMessageProps {
  message: ChatMessageData;
  userName?: string;
  userAvatarSrc?: string;
}

export function ChatMessage({ message, userName = "You", userAvatarSrc }: ChatMessageProps) {
  const isUser = message.role === "user";

  return (
    <div
      className={cn(
        "flex gap-3",
        isUser ? "flex-row-reverse" : "flex-row"
      )}
    >
      {/* Avatar */}
      <Avatar size="sm" className="flex-shrink-0 mt-0.5">
        {isUser ? (
          <>
            {userAvatarSrc && <Avatar.Image src={userAvatarSrc} />}
            <Avatar.Fallback>{userName[0]?.toUpperCase()}</Avatar.Fallback>
          </>
        ) : (
          <Avatar.Fallback className="bg-primary text-primary-foreground text-xs font-bold">
            AI
          </Avatar.Fallback>
        )}
      </Avatar>

      {/* Bubble */}
      <div className={cn("flex max-w-[75%] flex-col gap-1.5", isUser ? "items-end" : "items-start")}>
        <div
          className={cn(
            "rounded-2xl px-4 py-2.5 text-sm leading-relaxed",
            isUser
              ? "rounded-tr-sm bg-primary text-primary-foreground"
              : "rounded-tl-sm bg-muted text-foreground"
          )}
        >
          <p className="whitespace-pre-wrap break-words">{message.content}</p>
        </div>

        {message.toolEvents && message.toolEvents.length > 0 && (
          <div className="flex flex-col gap-1 w-full">
            {message.toolEvents.map((evt, i) => (
              <div
                key={i}
                className={cn(
                  "flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs",
                  evt.status === "success"
                    ? "border-success/30 bg-success/5 text-success-700"
                    : "border-danger/30 bg-danger/5 text-danger-700"
                )}
              >
                <span>{evt.status === "success" ? "✓" : "✗"}</span>
                <span className="font-medium">{evt.toolName}</span>
                {evt.summary && <span className="text-muted-foreground">— {evt.summary}</span>}
              </div>
            ))}
          </div>
        )}

        {message.createdAt && (
          <p className="text-[10px] text-muted-foreground">
            {new Date(message.createdAt).toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </p>
        )}
      </div>
    </div>
  );
}
