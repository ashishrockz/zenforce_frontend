"use client";

import { Button, cn } from "@heroui/react";
import { useRef, useState } from "react";

interface ChatInputProps {
  onSend: (text: string) => void;
  isLoading?: boolean;
  placeholder?: string;
  className?: string;
  disabled?: boolean;
}

export function ChatInput({
  onSend,
  isLoading,
  placeholder = "Ask anything or give a command…",
  className,
  disabled,
}: ChatInputProps) {
  const [text, setText] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  function handleSubmit() {
    const trimmed = text.trim();
    if (!trimmed || isLoading || disabled) return;
    onSend(trimmed);
    setText("");
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
    }
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  }

  function handleInput(e: React.ChangeEvent<HTMLTextAreaElement>) {
    setText(e.target.value);
    const el = textareaRef.current;
    if (el) {
      el.style.height = "auto";
      el.style.height = `${Math.min(el.scrollHeight, 180)}px`;
    }
  }

  return (
    <div
      className={cn(
        "flex items-end gap-2 rounded-xl border border-border bg-background p-2 shadow-sm",
        "focus-within:ring-2 focus-within:ring-primary/30 focus-within:border-primary",
        "transition-shadow",
        className
      )}
    >
      <textarea
        ref={textareaRef}
        rows={1}
        value={text}
        onChange={handleInput}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        disabled={disabled || isLoading}
        aria-label="Message"
        className={cn(
          "flex-1 resize-none bg-transparent px-2 py-1.5 text-sm text-foreground",
          "placeholder:text-muted-foreground focus:outline-none disabled:opacity-50",
          "min-h-[36px] max-h-[180px]"
        )}
      />
      <Button
        size="sm"
        isIconOnly
        isDisabled={!text.trim() || isLoading || disabled}
        onPress={handleSubmit}
        aria-label="Send"
        className="flex-shrink-0"
      >
        {isLoading ? (
          <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
            <path d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" opacity={0.25}/>
            <path d="M21 12a9 9 0 01-9-9"/>
          </svg>
        ) : (
          <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
            <line x1="22" y1="2" x2="11" y2="13"/>
            <polygon points="22 2 15 22 11 13 2 9 22 2"/>
          </svg>
        )}
      </Button>
    </div>
  );
}
