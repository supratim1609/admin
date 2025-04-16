"use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type React from "react";
import type { ReactNode } from "react";

interface SidebarNavProps extends React.HTMLAttributes<HTMLElement> {
  items: {
    href: string;
    title: string;
    icon?: ReactNode;
    onClick?: () => void;
    active?: boolean;
  }[];
}

export function SidebarNav({ className, items, ...props }: SidebarNavProps) {
  return (
    <nav className={cn("flex space-y-2 flex-col", className)} {...props}>
      {items.map((item) => (
        <Button
          key={item.href + Math.random()}
          variant={item.active ? "secondary" : "ghost"}
          className="w-full justify-start font-medium"
          onClick={item.onClick}
        >
          {item.icon}
          <span className="ml-2">{item.title}</span>
        </Button>
      ))}
    </nav>
  );
}
