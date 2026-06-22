"use client";

import { Avatar, Button, Dropdown, cn } from "@heroui/react";
import Link from "next/link";
import type { ReactNode } from "react";

interface TopNavUser {
  name: string;
  email: string;
  avatarSrc?: string;
  role?: string;
}

interface TopNavProps {
  user?: TopNavUser;
  onLogout?: () => void;
  trailing?: ReactNode;
  className?: string;
}

function initials(name: string) {
  return name.split(" ").map((p) => p[0]).slice(0, 2).join("").toUpperCase();
}

export function TopNav({ user, onLogout, trailing, className }: TopNavProps) {
  return (
    <header
      className={cn(
        "flex h-16 items-center justify-between border-b border-border bg-background px-6",
        className
      )}
    >
      <div className="flex items-center gap-3">{trailing}</div>

      <div className="flex items-center gap-3">
        <Button variant="ghost" isIconOnly size="sm" aria-label="Notifications">
          <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
            <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/>
            <path d="M13.73 21a2 2 0 01-3.46 0"/>
          </svg>
        </Button>

        {user ? (
          <Dropdown>
            <Dropdown.Trigger className="flex items-center gap-2 rounded-lg p-1 hover:bg-muted transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/40">
              <Avatar size="sm">
                {user.avatarSrc ? <Avatar.Image src={user.avatarSrc} /> : null}
                <Avatar.Fallback>{initials(user.name)}</Avatar.Fallback>
              </Avatar>
              <div className="hidden text-left sm:block">
                <p className="text-sm font-medium text-foreground leading-none">{user.name}</p>
                {user.role && (
                  <p className="text-xs text-muted-foreground mt-0.5">{user.role}</p>
                )}
              </div>
              <svg className="h-4 w-4 text-muted-foreground" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                <polyline points="6 9 12 15 18 9"/>
              </svg>
            </Dropdown.Trigger>

            <Dropdown.Popover placement="bottom end" className="w-56">
              <div className="border-b border-border px-3 py-2.5">
                <p className="text-sm font-semibold text-foreground truncate">{user.name}</p>
                <p className="text-xs text-muted-foreground truncate">{user.email}</p>
              </div>

              <Dropdown.Menu>
                <Dropdown.Item>
                  <Link href="/profile" className="flex w-full items-center gap-2.5 py-0.5">
                    <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}><circle cx="12" cy="8" r="4"/><path d="M20 21a8 8 0 10-16 0"/></svg>
                    My Profile
                  </Link>
                </Dropdown.Item>
                <Dropdown.Item>
                  <Link href="/settings" className="flex w-full items-center gap-2.5 py-0.5">
                    <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/></svg>
                    Settings
                  </Link>
                </Dropdown.Item>

                {onLogout && (
                  <Dropdown.Section>
                    <Dropdown.Item onAction={onLogout} className="text-danger focus:bg-danger/10">
                      <span className="flex items-center gap-2.5 py-0.5">
                        <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
                        Sign out
                      </span>
                    </Dropdown.Item>
                  </Dropdown.Section>
                )}
              </Dropdown.Menu>
            </Dropdown.Popover>
          </Dropdown>
        ) : (
          <Link href="/login">
            <Button size="sm">Sign in</Button>
          </Link>
        )}
      </div>
    </header>
  );
}
