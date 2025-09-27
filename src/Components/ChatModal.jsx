import React, { useEffect, useMemo, useRef, useState } from 'react'
import { io } from 'socket.io-client'
import axios from 'axios'

// Simple animated loader (spinner)
const Loader = () => (
    <div className="flex items-center justify-center h-full">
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

const ChatModal = ({ me, peer, onClose }) => {
    const [messages, setMessages] = useState([])
    const [text, setText] = useState('')
    const [sending, setSending] = useState(false)
    const [loading, setLoading] = useState(true)
    const bottomRef = useRef(null)

    const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:3000'
    const socket = useMemo(() => {
        const token = localStorage.getItem('token')
        return io(API_BASE, {
            withCredentials: true,
            auth: { token },
        })
    }, [])

    useEffect(() => {
        setLoading(true)
        const fetchHistory = async () => {
            try {
                const resp = await axios.get(`${API_BASE}/messages/${peer._id}`, { withCredentials: true })
                setMessages(resp?.data?.data || [])
                // mark as read
                await axios.patch(`${API_BASE}/messages/${peer._id}/read`, {}, { withCredentials: true })
                // also emit socket read for live ack
                socket.emit('message:read', { from: peer._id })
            } catch (e) {
                setMessages([])
            } finally {
                setLoading(false)
            }
        }
        fetchHistory()
        // eslint-disable-next-line
    }, [peer?._id])

    useEffect(() => {
        const onReceived = (msg) => {
            if (String(msg.sender) === String(peer._id)) {
                setMessages((prev) => [...prev, msg])
            }
        }
        const onSent = (msg) => {
            if (String(msg.receiver) === String(peer._id)) {
                setMessages((prev) => [...prev, msg])
            }
        }
        const onReadAck = ({ by }) => {
            if (String(by) === String(peer._id)) {
                setMessages((prev) => prev.map(m => ({ ...m, isRead: true })))
            }
        }
        socket.on('message:received', onReceived)
        socket.on('message:sent', onSent)
        socket.on('message:read:ack', onReadAck)
        return () => {
            socket.off('message:received', onReceived)
            socket.off('message:sent', onSent)
            socket.off('message:read:ack', onReadAck)
            socket.close()
        }
    }, [socket, peer?._id])

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
    }, [messages])

    const handleSend = async () => {
        if (!text.trim()) return
        setSending(true)
        socket.emit('message:send', { to: peer._id, text }, (ack) => {
            setSending(false)
            if (!ack?.ok) return
            setText('')
        })
    }

    console.log(peer)

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
            <div className="absolute inset-0 bg-black/50" onClick={onClose}></div>
            <div
                className="relative bg-white rounded-2xl shadow-2xl flex flex-col"
                style={{
                    width: '400px',
                    height: '600px',
                    maxWidth: '95vw',
                    maxHeight: '95vh',
                }}
            >
                <div className="px-4 py-3 border-b flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <img
                            className="w-8 h-8 rounded-full"
                            src={peer?.profileImage || `https://ui-avatars.com/api/?name=${peer?.firstName || 'U'}`}
                            alt="avatar"
                        />
                        <div className="font-semibold">{peer?.firstName} {peer?.lastName}</div>
                    </div>
                    <button className="text-gray-500 hover:text-black" onClick={onClose}>&times;</button>
                </div>
                <div
                    className="flex-1 overflow-y-auto p-4 space-y-2 bg-gray-50"
                    style={{
                        minHeight: 0,
                        maxHeight: 'calc(600px - 56px - 64px)',
                    }}
                >
                    {loading ? (
                        <Loader />
                    ) : (
                        <>
                            {messages.map((m) => {
                                const mine = String(m.sender) === String(me?._id)
                                return (
                                    <div key={m._id || m.createdAt} className={`flex ${mine ? 'justify-end' : 'justify-start'}`}>
                                        <div className={`px-3 py-2 rounded-2xl text-sm max-w-[75%] ${mine ? 'bg-indigo-600 text-white rounded-br-none' : 'bg-white text-gray-800 rounded-bl-none border'}`}>
                                            {m.text}
                                            <div className="flex items-center gap-2 justify-end mt-1">
                                                <div className="text-[10px] opacity-70">{new Date(m.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
                                                {mine && (
                                                    <span className={`text-[10px] ${m.isRead ? 'text-blue-200' : 'text-white/70'}`}>
                                                        {m.isRead ? 'Seen' : 'Sent'}
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                )
                            })}
                            <div ref={bottomRef} />
                        </>
                    )}
                </div>
                <div className="p-3 border-t flex items-center gap-2" style={{ minHeight: '64px' }}>
                    <input
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        className="flex-1 px-3 py-2 rounded-full border focus:outline-none focus:ring-2 focus:ring-indigo-400"
                        placeholder="Type a message"
                        disabled={loading}
                    />
                    <button
                        onClick={handleSend}
                        disabled={sending || !text.trim() || loading}
                        className="px-4 py-2 rounded-full bg-indigo-600 text-white disabled:opacity-50"
                    >Send</button>
                </div>
            </div>
        </div>
    )
}

export default ChatModal
