import React, { useEffect, useMemo, useState } from 'react'
import axios from 'axios'
import { io } from 'socket.io-client'


const Loader = () => (
  <div className="flex items-center justify-center h-full py-12">
    <div className="loader-spinner" />
    <style>
      {`
      .loader-spinner {
        border: 4px solid #e0e7ff;
        border-top: 4px solid #6366f1;
        border-radius: 50%;
        width: 40px;
        height: 40px;
        animation: spin 1s linear infinite;
      }
      @keyframes spin {
        0% { transform: rotate(0deg);}
        100% { transform: rotate(360deg);}
      }
      `}
    </style>
  </div>
)

const ChatSidebar = ({ me, open, onClose, onSelectPeer }) => {
  const [conversations, setConversations] = useState([])
  const [loading, setLoading] = useState(false)
  const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:3000'

  const socket = useMemo(() => {
    const token = localStorage.getItem('token')
    return io(API_BASE, {
      withCredentials: true,
      auth: { token },
    })
  }, [])

  const loadConversations = async () => {
    setLoading(true)
    try {
      const resp = await axios.get(`${API_BASE}/conversations`, { withCredentials: true })
      setConversations(resp?.data?.data || [])
    } catch (e) {
      setConversations([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (!open) return
    loadConversations()
    const interval = setInterval(loadConversations, 15000)
    return () => clearInterval(interval)
    // eslint-disable-next-line
  }, [open])

  useEffect(() => {
    const onIncoming = (msg) => {
      setConversations((prev) => {
        const next = [...prev]
        const idx = next.findIndex(c => String(c.peer._id) === String(msg.sender))
        if (idx >= 0) {
          const item = { ...next[idx] }
          item.lastMessage = {
            _id: msg._id,
            text: msg.text,
            createdAt: msg.createdAt,
            sender: String(msg.sender),
            receiver: String(msg.receiver),
          }
          item.unreadCount = (item.unreadCount || 0) + 1
          next.splice(idx, 1)
          return [item, ...next]
        } else {
          return [{ peer: { _id: msg.sender }, lastMessage: msg, unreadCount: 1 }, ...next]
        }
      })
    }
    socket.on('message:received', onIncoming)
    return () => {
      socket.off('message:received', onIncoming)
    }
  }, [socket])

  // console.log(conversations)

  return (
    <>
      {open && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Overlay */}
          <div
            className="fixed inset-0 bg-black/40 transition-opacity duration-300"
            onClick={onClose}
            aria-label="Close chat sidebar"
          ></div>
          {/* Sidebar */}
          <aside
            className="relative h-full w-[350px] max-w-full bg-white shadow-2xl border-l border-gray-200 flex flex-col transition-transform duration-300 ease-in-out z-50"
            style={{
              borderTopLeftRadius: "1.5rem",
              borderBottomLeftRadius: "1.5rem",
              minWidth: "320px",
            }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-tl-2xl">
              <span className="text-lg font-bold text-indigo-700 tracking-tight">Chats</span>
              <button
                className="text-2xl text-gray-400 hover:text-indigo-600 font-bold transition-colors"
                onClick={onClose}
                aria-label="Close chat sidebar"
                type="button"
              >
                &times;
              </button>
            </div>
            {/* Search */}
            <div className="px-4 py-3 border-b border-gray-100 bg-white">
              <input
                className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-200 transition"
                placeholder="Search chats..."
                // TODO: Implement search logic
              />
            </div>
            {/* Conversation List */}
            <div className="flex-1 overflow-y-auto px-2 py-3 bg-gradient-to-b from-white to-indigo-50">
              {loading ? (
                <Loader />
              ) : conversations && conversations.length > 0 ? (
                <ul className="space-y-1">
                  {conversations.map((c) => (
                    <li key={c.peer._id}>
                      <button
                        className="w-full flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-indigo-100 transition group"
                        onClick={() => {
                          onSelectPeer(c.peer);
                          setConversations(prev =>
                            prev.map(x =>
                              String(x.peer._id) === String(c.peer._id)
                                ? { ...x, unreadCount: 0 }
                                : x
                            )
                          );
                        }}
                      >
                        <img
                          className="w-11 h-11 rounded-full border-2 border-indigo-100 object-cover shadow-sm"
                          src={
                            c.peer.profileImage ||
                            `https://ui-avatars.com/api/?name=${encodeURIComponent(
                              c.peer.firstName || "U"
                            )}`
                          }
                          alt={c.peer.firstName}
                        />
                        <div className="flex-1 min-w-0 text-left">
                          <div className="flex items-center gap-1">
                            <span className="text-sm font-semibold text-gray-900 truncate">
                              {c.peer.firstName} {c.peer.secondName}
                            </span>
                            {c.unreadCount > 0 && (
                              <span className="ml-2 bg-red-500 text-white text-xs font-bold rounded-full h-5 min-w-5 px-2 flex items-center justify-center shadow">
                                {c.unreadCount}
                              </span>
                            )}
                          </div>
                          <div className="text-xs text-gray-500 truncate mt-0.5">
                            {c.lastMessage?.text
                              ? c.lastMessage.text.length > 40
                                ? c.lastMessage.text.slice(0, 40) + "…"
                                : c.lastMessage.text
                              : <span className="text-indigo-400">Say hi 👋</span>}
                          </div>
                        </div>
                        <div className="flex flex-col items-end ml-2">
                          {c.lastMessage?.createdAt && (
                            <span className="text-[10px] text-gray-400 font-medium">
                              {new Date(c.lastMessage.createdAt).toLocaleTimeString([], {
                                hour: "2-digit",
                                minute: "2-digit",
                              })}
                            </span>
                          )}
                        </div>
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="flex flex-col items-center justify-center h-full py-12 text-gray-400">
                  <svg
                    className="w-12 h-12 mb-2 text-indigo-200"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.5}
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M7 8h10M7 12h4m1 8.5l-2.5-2.5H6a2 2 0 01-2-2V6a2 2 0 012-2h12a2 2 0 012 2v10a2 2 0 01-2 2h-3.5L13 20.5z"
                    />
                  </svg>
                  <span className="text-sm">No conversations yet.</span>
                </div>
              )}
            </div>
          </aside>
        </div>
      )}
    </>
  )
}

export default ChatSidebar
