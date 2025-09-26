
import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { deleteUser, getUser } from '../redux/userSlice';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { FaBell, FaPaperPlane } from 'react-icons/fa';
import ChatModal from './ChatModal';
import ChatSidebar from './ChatSidebar';
import { setConnections } from '../redux/connectionsSlice';

// Simple Toast component
const Toast = ({ message, onClose }) => (
    <div className="fixed top-5 right-5 z-[9999] bg-green-600 text-white px-6 py-3 rounded shadow-lg animate-fadeInOverlay">
        {message}
        <button className="ml-4 text-white font-bold" onClick={onClose}>&times;</button>
    </div>
);

const sidebarAnimation =
    "fixed top-0 right-0 h-full w-80 bg-white shadow-2xl z-50 transform transition-transform duration-500 ease-in-out";
const sidebarOpen = "translate-x-0";
const sidebarClosed = "translate-x-full";
const overlayAnimation =
    "fixed inset-0 bg-black bg-opacity-40 z-40 transition-opacity duration-500 ease-in-out";

const Navbar = () => {
    const selector = useSelector((store) => store.userReducer)
    const [myConnections, setMyConnections] = useState([]);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [sidebarOpenState, setSidebarOpenState] = useState(false);
    const [modal, setModal] = useState(false);
    const [url, setUrl] = useState('');
    const [caption, setCaption] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [notiModal, setNotiModal] = useState(false);
    const [getNotifications, setGetNotifications] = useState([]);
    const [allComments, setAllComments] = useState();
    const [toast, setToast] = useState(null); // For toast message
    const [readMap, setReadMap] = useState({}); // Track which notifications have been read locally
    const [openChatList, setOpenChatList] = useState(false);
    const [chatPeer, setChatPeer] = useState(null);

    // Fetch notifications and comments
    useEffect(() => {
        const handleNotifications = async () => {
            try {
                const allNotifications = await axios.get('https://insta-backend-k0i9.onrender.com/get-like-notifications', { withCredentials: true });
                setGetNotifications(allNotifications?.data?.Notification || []);
            } catch (e) {
                setGetNotifications([]);
            }
        };
        handleNotifications();

        const handleCommentNotifications = async () => {
            try {
                const allComments = await axios.get('https://insta-backend-k0i9.onrender.com/get-comments-notifications', { withCredentials: true });
                setAllComments(allComments?.data?.getAllNotifications);
            } catch (e) {
                setAllComments([]);
            }
        }
        handleCommentNotifications();
    }, []);

    const GetCount = async () => {
        const getCountOfNoti = await axios.get('https://insta-backend-k0i9.onrender.com/get-like-notifications', { withCredentials: true })
        console.log("getCountOfNoti", getCountOfNoti)
    }

    const handleProfileClick = () => {
        setSidebarOpenState(true);
    };

    const handleCloseSidebar = () => {
        setSidebarOpenState(false);
    };

    const connectionsState = useSelector((s) => s.connections)
    useEffect(() => {
        const fetchConnections = async () => {
            try {
                const connections = await axios.get(`https://insta-backend-k0i9.onrender.com/request/get/all`, { withCredentials: true });
                const data = connections?.data?.allRequests || []
                setMyConnections(data);
                dispatch(setConnections(data))
            } catch (error) {
                setMyConnections([]);
            }
        };
        if (connectionsState.loaded && connectionsState.list) {
            setMyConnections(connectionsState.list)
            return
        }
        fetchConnections();
    }, []);

    const handleLogout = async () => {
        await axios.post("https://insta-backend-k0i9.onrender.com/logout", {}, { withCredentials: true });
        dispatch(deleteUser());
        dispatch(getUser(null))
        localStorage.removeItem("token")
        setSidebarOpenState(false);
        navigate('/');
    };

    // --- REWRITE handlePost to send FormData with key "url" ---
    const handlePost = async () => {
        setLoading(true);
        setError('');
        setSuccess('');
        try {
            // If url is a File object, send as FormData, else send as JSON
            let dataToSend;
            let config = { withCredentials: true };
            if (url && typeof url === 'object' && url instanceof File) {
                // If url is a File, use FormData
                dataToSend = new FormData();
                dataToSend.append('url', url); // key "url" as file
                dataToSend.append('caption', caption);
                // Set content-type to multipart/form-data automatically by browser
            } else {
                // url is a string (URL), send as JSON
                dataToSend = { url, caption };
            }
            await axios.post(
                `http://localhost:3000/post-image/${selector._id}`,
                dataToSend,
                // config,
                {withCredentials: true}
            );
            setSuccess('Image posted successfully!');
            setUrl('');
            setTimeout(() => {
                setModal(false);
                setSuccess('');
            }, 1200);
        } catch (err) {
            setError(err?.response?.data?.message || 'Failed to post image.');
        } finally {
            setLoading(false);
        }
    };

    const handleModalClose = () => {
        setModal(false);
        setUrl('');
        setError('');
        setSuccess('');
    };

    // Show only unread notifications count
    const unreadNotifications = getNotifications?.filter(n => n?.isRead === false);

    // Handle read notification
    const handleRead = async (postid, notificationId) => {
        try {
            await axios.post(`https://insta-backend-k0i9.onrender.com/read-comment/${postid}`, {}, { withCredentials: true });
            // Update local state to mark as read
            setGetNotifications(prev =>
                prev.map(n =>
                    n._id === notificationId ? { ...n, isRead: true } : n
                )
            );
            setReadMap(prev => ({ ...prev, [notificationId]: true }));
            setToast("Comment readed successfully.");
            setTimeout(() => setToast(null), 2000);
        } catch (e) {
            setToast("Failed to mark as read.");
            setTimeout(() => setToast(null), 2000);
        }
    }

    console.log(getNotifications)
    const onlyTrue = getNotifications.filter((fil) => fil.isRead === false)
    console.log("onlyTrue", onlyTrue)
    return (
        <>
            {toast && <Toast message={toast} onClose={() => setToast(null)} />}
            <nav className="bg-white/80 backdrop-blur-sm shadow-lg border-b border-white/20 sticky top-0 z-30">
                <div className="max-w-7xl mx-auto px-4 py-3">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-8">
                            <button
                                className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent hover:from-indigo-700 hover:to-purple-700 transition-all duration-200"
                                onClick={() => navigate('/timeline')}
                            >
                                FellowDevs
                            </button>
                            
                            <div className="hidden md:flex items-center gap-6">
                                <div className="relative">
                                    <button
                                        className="px-4 py-2 text-indigo-600 hover:text-indigo-700 font-semibold rounded-xl bg-indigo-50 hover:bg-indigo-100 transition-all duration-200 transform hover:scale-105"
                                        onClick={() => navigate('/new-connections')}
                                    >
                                        New Connections
                                    </button>
                                   
                                </div>

                                <button
                                    className="px-4 py-2 text-purple-600 hover:text-purple-700 font-semibold rounded-xl bg-purple-50 hover:bg-purple-100 transition-all duration-200 transform hover:scale-105"
                                    onClick={() => navigate('/my-connections')}
                                >
                                    My Connections
                                </button>

                                <button
                                    className="px-4 py-2 text-purple-600 hover:text-purple-700 font-semibold rounded-xl bg-purple-50 hover:bg-purple-100 transition-all duration-200 transform hover:scale-105"
                                    onClick={() => navigate('/core')}
                                >
                                    Discover
                                </button>

                                <button
                                    className="px-4 py-2 text-green-600 hover:text-green-700 font-semibold rounded-xl bg-green-50 hover:bg-green-100 transition-all duration-200 transform hover:scale-105"
                                    onClick={() => setModal(true)}
                                >
                                    Post
                                </button>
                            </div>
                        </div>

                        {selector && (
                            <div className='flex gap-4 items-center'>
                                <div className="relative">
                                    <button
                                        className="relative p-2 text-gray-600 hover:text-indigo-600 transition-colors duration-200"
                                        onClick={() => setNotiModal(true)}
                                        aria-label="Show notifications"
                                    >
                                        <FaBell size={24} />
                                        {onlyTrue.length > 0 && (
                                            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center border-2 border-white shadow-lg">
                                                {onlyTrue.length}
                                            </span>
                                        )}
                                    </button>
                                </div>
                                <button
                                    className="p-2 rounded-full bg-indigo-600 text-white hover:bg-indigo-700"
                                    onClick={() => setOpenChatList(true)}
                                    title="Messages"
                                >
                                    <FaPaperPlane size={18} />
                                </button>
                                
                                <span className="hidden lg:block text-gray-700 font-medium">
                                    Welcome, <span className="text-indigo-600 font-semibold">{selector?.firstName}</span>
                                </span>
                                
                                <div 
                                    className="w-12 h-12 rounded-full overflow-hidden border-2 border-indigo-200 shadow-lg cursor-pointer transition-all duration-200 hover:scale-105 hover:border-indigo-400"
                                    onClick={handleProfileClick}
                                >
                                    <img
                                        alt="Profile"
                                        src={selector.profileImage || "https://ui-avatars.com/api/?name=" + (selector?.firstName || "U")}
                                        className="object-cover w-full h-full"
                                    />
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </nav>

            {sidebarOpenState && (
                <div
                    className={overlayAnimation}
                    style={{ animation: 'fadeInOverlay 0.5s' }}
                    onClick={handleCloseSidebar}
                ></div>
            )}

            <aside
                className={`${sidebarAnimation} ${sidebarOpenState ? sidebarOpen : sidebarClosed}`}
                style={{ boxShadow: '0 0 40px 0 rgba(80,80,120,0.15)' }}
            >
                <div className="flex flex-col h-full bg-white/95 backdrop-blur-sm">
                    <div className="flex items-center justify-between px-6 py-6 border-b border-gray-200 bg-gradient-to-r from-indigo-50 to-purple-50">
                        <div className="flex items-center gap-4">
                            <div 
                                className="w-16 h-16 rounded-full overflow-hidden border-4 border-indigo-200 shadow-lg cursor-pointer hover:border-indigo-400 transition-colors"
                                onClick={() => navigate('/my-pf')}
                            >
                                <img
                                    src={selector?.profileImage || "https://ui-avatars.com/api/?name=" + (selector?.firstName || "U")}
                                    alt="Profile"
                                    className="object-cover w-full h-full"
                                />
                            </div>
                            <div>
                                <div className="font-bold text-lg text-indigo-700">{selector?.firstName} {selector?.secondName}</div>
                                <div className="text-sm text-gray-500">{selector?.emailId}</div>
                            </div>
                        </div>
                        <button
                            className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-600 hover:text-gray-800 transition-colors"
                            onClick={handleCloseSidebar}
                            aria-label="Close sidebar"
                        >
                            &times;
                        </button>
                    </div>
                    
                    <div className="flex-1 px-6 py-6 flex flex-col gap-6">
                        <div>
                            <div className="font-semibold text-gray-700 mb-3 text-lg">Skills</div>
                            <div className="flex flex-wrap gap-2">
                                {selector?.skills && selector.skills.length > 0 ? (
                                    selector.skills.map((skill, i) => (
                                        <span
                                            key={i}
                                            className="px-3 py-1 bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-full text-xs font-semibold shadow-md"
                                        >
                                            {skill}
                                        </span>
                                    ))
                                ) : (
                                    <span className="text-gray-400 italic">No skills added yet</span>
                                )}
                            </div>
                        </div>
                        
                        <div className="space-y-3 text-sm text-gray-600">
                            <div className="flex items-center gap-3">
                                <span className="font-semibold text-gray-700">Gender:</span>
                                <span className="px-2 py-1 bg-gray-100 rounded-full">{selector?.gender || "N/A"}</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <span className="font-semibold text-gray-700">Lives in:</span>
                                <span className="px-2 py-1 bg-gray-100 rounded-full">{selector?.liveIn || "N/A"}</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <span className="font-semibold text-gray-700">Hometown:</span>
                                <span className="px-2 py-1 bg-gray-100 rounded-full">{selector?.hometown || "N/A"}</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <span className="font-semibold text-gray-700">Education:</span>
                                <span className="px-2 py-1 bg-gray-100 rounded-full">{selector?.education || "N/A"}</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <span className="font-semibold text-gray-700">Languages:</span>
                                <span className="px-2 py-1 bg-gray-100 rounded-full">
                                    {selector?.languagesKnown && selector.languagesKnown.length > 0
                                        ? selector.languagesKnown.join(", ")
                                        : "N/A"}
                                </span>
                            </div>
                        </div>
                        
                        <div className="mt-auto text-xs text-gray-400 bg-gray-50 p-3 rounded-xl">
                            Joined: {selector?.createdAt ? new Date(selector.createdAt).toLocaleDateString() : ''}
                        </div>
                    </div>
                    
                    <div className="px-6 py-4 border-t border-gray-200 flex flex-col gap-3 bg-gradient-to-r from-indigo-50 to-purple-50">
                        <button
                            className="w-full py-3 px-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-xl hover:from-indigo-700 hover:to-purple-700 transition-all duration-200 transform hover:scale-105"
                            onClick={() => {
                                setSidebarOpenState(false);
                                navigate('/update-my-profile');
                            }}
                        >
                            Update Profile
                        </button>
                        <button
                            className="w-full py-3 px-4 bg-gradient-to-r from-red-500 to-pink-500 text-white font-semibold rounded-xl hover:from-red-600 hover:to-pink-600 transition-all duration-200 transform hover:scale-105"
                            onClick={handleLogout}
                        >
                            Logout
                        </button>
                    </div>
                </div>
            </aside>
            <ChatSidebar me={selector} open={openChatList} onClose={() => setOpenChatList(false)} onSelectPeer={(peer) => { setChatPeer(peer); setOpenChatList(false); }} />
            {chatPeer && (
                <ChatModal me={selector} peer={chatPeer} onClose={() => setChatPeer(null)} />
            )}
            <style>
                {`
                @keyframes fadeInOverlay {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
                @keyframes skillPop {
                    0% { transform: scale(0.7);}
                    80% { transform: scale(1.1);}
                    100% { transform: scale(1);}
                }
                @keyframes modalFadeIn {
                    from { opacity: 0; transform: translateY(40px);}
                    to { opacity: 1; transform: translateY(0);}
                }
                `}
            </style>
            {modal && (
                <>
                    <div
                        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
                        onClick={handleModalClose}
                    ></div>
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                        <div
                            className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl p-8 w-full max-w-md flex flex-col gap-6 relative border border-white/20"
                            onClick={e => e.stopPropagation()}
                        >
                            <button
                                className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 text-2xl font-bold transition-colors"
                                onClick={handleModalClose}
                                aria-label="Close modal"
                                type="button"
                            >
                                &times;
                            </button>
                            
                            <h2 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent text-center">
                                Create New Post
                            </h2>
                            
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Image URL</label>
                                    <input
                                        type="file"
                                        // placeholder="https://example.com/your-image.jpg"
                                        // value={url}
                                        onChange={(e) => {
                                            if (e.target.files && e.target.files[0]) {
                                                setUrl(e.target.files[0]);
                                            } else {
                                                setUrl('');
                                            }
                                        }}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
                                        disabled={loading}
                                    />
                                </div>
                                
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Caption</label>
                                    <textarea
                                        placeholder="What's on your mind?"
                                        value={caption}
                                        onChange={(e) => setCaption(e.target.value)}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 resize-none h-24"
                                        disabled={loading}
                                    />
                                </div>
                            </div>
                            
                            {url && typeof url === 'object' && url instanceof File && (
                                <div className="flex justify-center">
                                    <img
                                        src={URL.createObjectURL(url)}
                                        alt="Preview"
                                        className="max-h-48 rounded-xl shadow-lg border border-gray-200"
                                        onError={e => { e.target.style.display = 'none'; }}
                                    />
                                </div>
                            )}
                            {url && typeof url === 'string' && (
                                <div className="flex justify-center">
                                    <img
                                        src={url}
                                        alt="Preview"
                                        className="max-h-48 rounded-xl shadow-lg border border-gray-200"
                                        onError={e => { e.target.style.display = 'none'; }}
                                    />
                                </div>
                            )}
                            
                            {error && (
                                <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm text-center">
                                    {error}
                                </div>
                            )}
                            {success && (
                                <div className="p-3 bg-green-50 border border-green-200 rounded-xl text-green-700 text-sm text-center">
                                    {success}
                                </div>
                            )}
                            
                            <div className="flex gap-4">
                                <button
                                    className="flex-1 py-3 px-6 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold hover:from-indigo-700 hover:to-purple-700 transition-all duration-200 transform hover:scale-105 disabled:opacity-60 disabled:transform-none"
                                    onClick={handlePost}
                                    disabled={loading || !url}
                                >
                                    {loading ? (
                                        <span className="flex items-center justify-center gap-2">
                                            <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24">
                                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"></path>
                                            </svg>
                                            Posting...
                                        </span>
                                    ) : (
                                        "Post"
                                    )}
                                </button>
                                <button
                                    className="flex-1 py-3 px-6 rounded-xl bg-gray-200 text-gray-700 font-semibold hover:bg-gray-300 transition-all duration-200 transform hover:scale-105"
                                    onClick={handleModalClose}
                                    disabled={loading}
                                    type="button"
                                >
                                    Cancel
                                </button>
                            </div>
                        </div>
                    </div>
                </>
            )}

            {notiModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
                    <div className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl w-full max-w-md relative border border-white/20">
                        <button
                            className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 text-2xl font-bold transition-colors"
                            onClick={() => setNotiModal(false)}
                            aria-label="Close"
                        >
                            &times;
                        </button>
                        
                        <div className="p-6 border-b border-gray-200">
                            <h2 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent flex items-center gap-3">
                                <FaBell className="text-indigo-500" /> 
                                Notifications
                            </h2>
                        </div>
                        
                        <div className="max-h-80 overflow-y-auto p-6">
                            {getNotifications && getNotifications.length > 0 ? (
                                <div className="space-y-4">
                                    {getNotifications.map((notification, index) => (
                                        <div
                                            key={index}
                                            className={`p-4 rounded-xl border transition-all duration-200 ${
                                                notification?.isRead || readMap[notification._id]
                                                    ? 'bg-gray-50 border-gray-200'
                                                    : 'bg-indigo-50 border-indigo-200 shadow-sm'
                                            }`}
                                        >
                                            <div className="flex items-start gap-3">
                                                <div className={`w-2 h-2 rounded-full mt-2 ${
                                                    notification?.isRead || readMap[notification._id]
                                                        ? 'bg-gray-400'
                                                        : 'bg-indigo-500'
                                                }`}></div>
                                                <div className="flex-1">
                                                    <p className="text-gray-800 text-sm leading-relaxed">
                                                        {notification?.message}
                                                    </p>
                                                    <p className="text-xs text-gray-500 mt-2">
                                                        {new Date(notification?.createdAt).toLocaleString()}
                                                    </p>
                                                </div>
                                                {!(notification?.isRead || readMap[notification._id]) && (
                                                    <button
                                                        onClick={() => handleRead(notification?.postId, notification?._id)}
                                                        className="px-3 py-1 text-xs bg-indigo-100 text-indigo-700 rounded-full hover:bg-indigo-200 transition-colors font-medium"
                                                    >
                                                        Mark as Read
                                                    </button>
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="text-center py-12">
                                    <div className="text-4xl mb-4">🔔</div>
                                    <h3 className="text-lg font-semibold text-gray-800 mb-2">No Notifications</h3>
                                    <p className="text-gray-500">You're all caught up!</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </>
    )
}

export default Navbar