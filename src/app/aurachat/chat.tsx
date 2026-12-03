type Message = {
  role: "user" | "assistant";
  content: string;
};

interface ChatProps {
  messages: Message[];
}

export default function Chat({ messages }: ChatProps) {
  return (
    <div className="h-[60vh] space-y-4 overflow-y-auto">
      {messages.map((message, index) => (
        <div
          key={index}
          className={\`flex \${message.role === "user" ? "justify-end" : "justify-start"}\`}
        >
          <div
            className={\`max-w-sm rounded-lg p-4 \${message.role === "user" ? "bg-indigo-500 text-white" : "bg-gray-200 text-gray-900"}\`}
          >
            {message.content}
          </div>
        </div>
      ))}
    </div>
  );
}
