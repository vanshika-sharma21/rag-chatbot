"use client";

import { useState } from "react";
import { useChat } from "@ai-sdk/react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export default function RAGChatBot() {
  const [input, setInput] = useState("");
  const { messages, sendMessage, status } = useChat();

  const sendUserMessage = () => {
    if (!input.trim()) return;
    sendMessage({ text: input });
    setInput("");
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      
      {/* Chat Area */}
      <div className="flex-1 max-w-5xl w-full mx-auto px-6 py-6 space-y-6 overflow-y-auto">

        {messages.map((message) => (
          <div key={message.id} className="space-y-4">
            {message.parts.map((part, i) => {
              if (part.type !== "text") return null;

              const isUser = message.role === "user";

              return (
                <div
                  key={`${message.id}-${i}`}
                  className={`flex w-full items-end gap-3 ${
                    isUser ? "justify-end" : "justify-start"
                  }`}
                >
                  {/* Bot Avatar */}
                  {!isUser && (
                    <div className="h-9 w-9 flex items-center justify-center rounded-full bg-black text-white">
                      🤖
                    </div>
                  )}

                  {/* Message Bubble */}
                  <div
                    className={`max-w-[70%] px-4 py-2 rounded-2xl text-sm leading-6 ${
                      isUser
                        ? "bg-black text-white rounded-br-none"
                        : "bg-gray-100 text-gray-900 rounded-bl-none"
                    }`}
                  >
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>
                      {part.text}
                    </ReactMarkdown>
                  </div>

                  {/* User Avatar */}
                  {isUser && (
                    <div className="h-9 w-9 flex items-center justify-center rounded-full bg-gray-200">
                      👤
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ))}

        {/* Typing Animation */}
        {(status === "submitted" || status === "streaming") && (
          <div className="flex items-end gap-3">
            <div className="h-9 w-9 flex items-center justify-center rounded-full bg-black text-white">
              🤖
            </div>

            <div className="flex gap-1 bg-gray-100 px-4 py-2 rounded-2xl">
              <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce [animation-delay:-0.3s]" />
              <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce [animation-delay:-0.15s]" />
              <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" />
            </div>
          </div>
        )}
      </div>

      {/* Input Box */}
      <div className="sticky bottom-0 bg-white px-6 pb-6 pt-2">
        <div className="relative w-full max-w-5xl mx-auto border rounded-2xl shadow-sm">
          
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                sendUserMessage();
              }
            }}
            placeholder="What would you like to know?"
            rows={2}
            className="w-full resize-none px-5 py-4 pr-16 outline-none rounded-2xl"
          />

          <button
            onClick={sendUserMessage}
            className="absolute right-3 bottom-3 h-9 w-9 flex items-center justify-center bg-black text-white rounded-xl"
          >
            ➤
          </button>
        </div>
      </div>

    </div>
  );
}