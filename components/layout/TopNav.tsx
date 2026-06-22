"use client";

import { Avatar, Button, Dropdown, Menu, cn } from "@heroui/react";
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
  return name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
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
        {/* Notification bell placeholder */}
        <Button variant="ghost" isIconOnly size="sm" aria-label="Notifications">
          <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
            <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/>
            <path d="M13.73 21a2 2 0 01-3.46 0"/>
          </svg>
        </Button>

        {user ? (
          <Dropdown>
            <Dropdown.Trigger>
              <div className="flex cursor-pointer items-center gap-2 rounded-lg p-1 hover:bg-muted transition-colors focus:outline-none">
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
              </div>
            </Dropdown.Trigger>
            <Dropdown.Popover placement="bottom end" className="w-52">
              <div className="border-b border-border px-3 py-2">
                <p className="text-sm font-semibold text-foreground truncate">{user.name}</p>
                <p className="text-xs text-muted-foreground truncate">{user.email}</p>
              </div>
              <Menu>
                <Menu.Item>
                  <Link href="/profile" className="flex w-full items-center gap-2">
                    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}><circle cx="12" cy="8" r="4"/><path d="M20 21a8 8 0 10-16 0"/></svg>
                    My Profile
                  </Link>
                </Menu.Item>
                <Menu.Item>
                  <Link href="/settings" className="flex w-full items-center gap-2">
                    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}><circle cx="12" cy="12" r="3"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41M18.66 5.34l1.41-1.41"/></svg>
                    Settings
                  </Link>
                </Menu.Item>
                {onLogout && (
                  <>
                    <Menu.Section>
                      <Menu.Item onAction={onLogout} className="text-danger">
                        <div className="flex items-center gap-2">
                          <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
                          Sign out
                        </div>
                      </Menu.Item>
                    </Menu.Section>
                  </>
                )}
              </Menu>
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
