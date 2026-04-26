'use client'

import React from "react"

import { useState, useRef, useEffect } from 'react'

interface Message {
  id: number
  text: string
  sender: 'patient' | 'dietitian'
  timestamp: string
}

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: 'Hello! How are you feeling with the new diet plan?',
      sender: 'dietitian',
      timestamp: '10:30 AM',
    },
    {
      id: 2,
      text: 'I am feeling great! The meals are delicious and I am not feeling hungry.',
      sender: 'patient',
      timestamp: '10:32 AM',
    },
    {
      id: 3,
      text: "That's wonderful to hear! Make sure to drink plenty of water and get enough rest.",
      sender: 'dietitian',
      timestamp: '10:35 AM',
    },
    {
      id: 4,
      text: 'Can I have a cheat day?',
      sender: 'patient',
      timestamp: '10:40 AM',
    },
    {
      id: 5,
      text: 'One cheat meal a week is fine. Just make sure to balance it with extra exercise.',
      sender: 'dietitian',
      timestamp: '10:42 AM',
    },
  ])

  const [newMessage, setNewMessage] = useState('')
  const chatAreaRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (chatAreaRef.current) {
      chatAreaRef.current.scrollTop = chatAreaRef.current.scrollHeight
    }
  }, [messages])

  const sendMessage = (e: React.FormEvent) => {
    e.preventDefault()
    if (newMessage.trim()) {
      const newMsg: Message = {
        id: Math.max(...messages.map((m) => m.id), 0) + 1,
        text: newMessage,
        sender: 'patient',
        timestamp: new Date().toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
        }),
      }
      setMessages([...messages, newMsg])
      setNewMessage('')

      setTimeout(() => {
        const responses = [
          'That sounds good!',
          'I understand. Let me help you with that.',
          'Great question! Let me give you some advice.',
          'Thanks for updating me!',
          'Keep up the great work!',
        ]
        const randomResponse =
          responses[Math.floor(Math.random() * responses.length)]
        const dietitianMsg: Message = {
          id: newMsg.id + 1,
          text: randomResponse,
          sender: 'dietitian',
          timestamp: new Date().toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
          }),
        }
        setMessages((prev) => [...prev, dietitianMsg])
      }, 1000)
    }
  }

  return (
    <div className="container">
      <h2 style={{ marginBottom: '30px', color: 'var(--primary-dark)' }}>
        Chat with Dietitian
      </h2>

      <div className="section">
        <div className="chat-area" ref={chatAreaRef}>
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`message ${msg.sender}`}
            >
              <strong>{msg.sender === 'patient' ? 'You' : 'Dr. Sarah'}:</strong>
              <p style={{ margin: '4px 0 0 0' }}>{msg.text}</p>
              <div
                style={{
                  fontSize: '11px',
                  marginTop: '4px',
                  opacity: 0.7,
                }}
              >
                {msg.timestamp}
              </div>
            </div>
          ))}
        </div>

        <form onSubmit={sendMessage} style={{ display: 'flex', gap: '10px' }}>
          <input
            type="text"
            placeholder="Type your message..."
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            style={{
              flex: 1,
              padding: '12px',
              border: '1px solid #E5E7EB',
              borderRadius: '8px',
              fontSize: '14px',
            }}
          />
          <button
            type="submit"
            className="btn btn-primary"
            style={{ padding: '12px 24px' }}
          >
            <i className="fas fa-paper-plane"></i> Send
          </button>
        </form>
      </div>
    </div>
  )
}
