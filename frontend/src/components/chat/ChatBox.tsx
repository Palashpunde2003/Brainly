// AIChatPanel.tsx
import { useState } from 'react'
import { X } from 'lucide-react'

export default function ChatBox({ onClose }: { onClose: () => void }) {
  const [messages, setMessages] = useState<{role: string, text: string}[]>([])
  const [input, setInput] = useState('')

  const send = () => {
    if (!input.trim()) return
    setMessages(m => [...m, { role: 'user', text: input }])
    setInput('')
    // call your AI API here
  }

  return (
    <div className="w-80 shrink-0 border-l flex flex-col bg-white">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b">
        <span className="font-medium text-sm">Ask AI</span>
        <button onClick={onClose}><X className="w-4 h-4" /></button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.map((m, i) => (
          <div key={i} className={`text-sm px-3 py-2 rounded-xl max-w-[85%] ${
            m.role === 'user'
              ? 'bg-violet-600 text-white ml-auto'
              : 'bg-gray-100 text-gray-800'
          }`}>
            {m.text}
          </div>
        ))}
      </div>

      {/* Input */}
      <div className="p-3 border-t flex gap-2">
        <input
          className="flex-1 text-sm border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-violet-300"
          placeholder="Ask anything..."
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && send()}
        />
        <button
          onClick={send}
          className="px-3 py-2 bg-violet-600 text-white text-sm rounded-lg"
        >
          Send
        </button>
      </div>
    </div>
  )
}