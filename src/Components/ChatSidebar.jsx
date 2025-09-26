import React, { useEffect, useMemo, useState } from 'react'
import axios from 'axios'
import { io } from 'socket.io-client'

const ChatSidebar = ({ me, open, onClose, onSelectPeer }) => {
  const [conversations, setConversations] = useState([])
  const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:3000'

  const socket = useMemo(() => {
    const token = localStorage.getItem('token')
    return io(API_BASE, {
      withCredentials: true,
      auth: { token },
    })
  }, [])

  const loadConversations = async () => {
    try {
      const resp = await axios.get(`${API_BASE}/conversations`, { withCredentials: true })
      setConversations(resp?.data?.data || [])
    } catch (e) {
      setConversations([])
    }
  }

  useEffect(() => {
    if (!open) return
    loadConversations()
    const interval = setInterval(loadConversations, 15000)
    return () => clearInterval(interval)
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

  return (
    <>
      {open && (
        <div className="fixed inset-0 z-40">
          <div className="absolute inset-0 bg-black/50" onClick={onClose}></div>
          <div className="absolute right-0 top-0 h-full w-80 bg-white rounded-l-2xl shadow-2xl p-4 flex flex-col">
            <div className="flex items-center justify-between mb-3">
              <div className="font-semibold">Messages</div>
              <button className="text-gray-500 hover:text-black" onClick={onClose}>&times;</button>
            </div>
            <div className="mb-3">
              <input className="w-full px-3 py-2 rounded-xl border" placeholder="Search" />
            </div>
            <div className="flex-1 overflow-y-auto space-y-2">
              {conversations.map((c) => (
                <button key={c.peer._id} className="w-full flex items-center gap-3 p-2 rounded-xl hover:bg-gray-50 text左" onClick={() => { onSelectPeer(c.peer); setConversations(prev => prev.map(x => String(x.peer._id) === String(c.peer._id) ? { ...x, unreadCount: 0 } : x)); }}>
                  <img className="w-10 h-10 rounded-full" src={c.peer.profileImage || `https://ui-avatars.com/api/?name=${c.peer.firstName||'U'}`} />
                  <div className="flex-1">
                    <div className="text-sm font-medium">{c.peer.firstName} {c.peer.secondName}</div>
                    <div className="text-xs text-gray-500 truncate">{c.lastMessage?.text || 'Say hi 👋'}</div>
                  </div>
                  {c.unreadCount > 0 && (
                    <span className="ml-2 bg-red-500 text-white text-xs font-bold rounded-full h-5 min-w-5 px-2 flex items-center justify-center">{c.unreadCount}</span>
                  )}
                </button>
              ))}
              {(!conversations || conversations.length === 0) && (
                <div className="text-sm text-gray-500">No conversations yet.</div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default ChatSidebar


