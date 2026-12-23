"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuGroup,
} from "@/components/ui/dropdown-menu";

import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import {
  Bot,
  Code,
  FileText,
  Import,
  Loader2,
  Power,
  PowerOff,
  Braces,
  Variable,
} from "lucide-react";
import React from "react";
import { cn } from "@/lib/utils";
import { AIChatSidePanel } from "@/modules/ai-chat/components/ai-chat-sidebarpanel";

interface ToggleAIProps {
  isEnabled: boolean;
  onToggle: (value: boolean) => void;

  suggestionLoading: boolean;
  loadingProgress?: number;
  activeFeature?: string;
}

const ToggleAI: React.FC<ToggleAIProps> = ({
  isEnabled,
  onToggle,

  suggestionLoading,
  loadingProgress = 0,
  activeFeature,
}) => {
  const [isChatOpen, setIsChatOpen] = useState(false);

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button
              size="sm"
              variant={isEnabled ? "default" : "outline"}
              className={cn(
                "relative gap-2 h-8 px-3 text-sm font-medium transition-all duration-200",
                isEnabled
                  ? "bg-zinc-900 hover:bg-zinc-800 text-zinc-50 border-zinc-800 dark:bg-zinc-50 dark:hover:bg-zinc-200 dark:text-zinc-900 dark:border-zinc-200"
                  : "bg-background hover:bg-accent text-foreground border-border",
                suggestionLoading && "opacity-75",
              )}>
              {suggestionLoading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Bot className="h-4 w-4" />
              )}
              <span>AI</span>
              <div
                className={cn(
                  "w-2 h-2 rounded-full animate-pulse",
                  isEnabled ? "bg-green-500" : "bg-red-500",
                )}
              />
            </Button>
          }
        />
        <DropdownMenuContent align="end" className="w-72">
          <DropdownMenuGroup>
            <DropdownMenuLabel className="flex items-center justify-between py-2">
              <div className="flex items-center gap-2">
                <Bot className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm font-medium">AI Assistant</span>
              </div>

              <Badge
                variant="outline"
                className={cn(
                  "text-xs",
                  isEnabled
                    ? "bg-zinc-900 text-zinc-50 border-zinc-800 dark:bg-zinc-50 dark:text-zinc-900 dark:border-zinc-200"
                    : "bg-muted text-muted-foreground",
                )}>
                {isEnabled ? "Active" : "Inactive"}
              </Badge>
            </DropdownMenuLabel>
          </DropdownMenuGroup>

          {/* Keep your existing progress, separators and menu items here */}
        </DropdownMenuContent>
      </DropdownMenu>

      <AIChatSidePanel
        isOpen={isChatOpen}
        onClose={() => setIsChatOpen(false)}
      />
    </>
  );
};

export default ToggleAI;
