"use client";

import { useSocket } from "@/contexts/SocketProvider";
import { Button } from "@workspace/ui/components/button";
import { Input } from "@workspace/ui/components/input";
import React, { useState, useRef, useEffect } from "react";

const Page = () => {
  const { sendMessage, messages, userId } = useSocket();
  const [message, setMessage] = useState("");
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="flex flex-col items-center justify-center h-screen w-full px-4 sm:px-6 lg:px-8 bg-muted">
      <div className="w-full max-w-screen-sm flex flex-col gap-4">
        <div className="flex flex-col h-[60vh] border rounded-xl bg-background shadow-sm p-4 overflow-y-auto">
          <header className="text-lg font-semibold text-muted-foreground mb-2">
            Messages
          </header>
          <div className="flex flex-col gap-3">
            {messages.map((msg, index) => {
              const isOwn = msg.user === userId;
              return (
                <div
                  key={index}
                  className={`flex ${
                    isOwn ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`rounded-xl px-4 py-2 max-w-[75%] ${
                      isOwn
                        ? "bg-primary text-primary-foreground"
                        : "bg-accent text-accent-foreground"
                    }`}
                  >
                    <p className="text-sm">{msg.message}</p>
                    <p className="text-[10px] text-muted-foreground text-right mt-1">
                      {new Date(msg.timestamp).toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </p>
                  </div>
                </div>
              );
            })}
            <div ref={scrollRef} />
          </div>
        </div>

        <form
          className="flex items-center gap-3"
          onSubmit={(e) => {
            e.preventDefault();
            if (!message.trim()) return;
            sendMessage(message);
            setMessage("");
          }}
        >
          <Input
            className="flex-1"
            placeholder="Type your message..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
          <Button type="submit" className="w-28">
            Send
          </Button>
        </form>
      </div>
    </div>
  );
};

export default Page;
