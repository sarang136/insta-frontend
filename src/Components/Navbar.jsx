// import React, { useEffect, useState } from 'react'
// import { useDispatch, useSelector } from 'react-redux'
// import { deleteUser, getUser } from '../redux/userSlice';
// import { useNavigate } from 'react-router-dom';
// import axios from 'axios';
// import { FaBell } from 'react-icons/fa';

// // Simple Toast component
// const Toast = ({ message, onClose }) => (
//     <div className="fixed top-5 right-5 z-[9999] bg-green-600 text-white px-6 py-3 rounded shadow-lg animate-fadeInOverlay">
//         {message}
//         <button className="ml-4 text-white font-bold" onClick={onClose}>&times;</button>
//     </div>
// );

// const sidebarAnimation =
//     "fixed top-0 right-0 h-full w-80 bg-white shadow-2xl z-50 transform transition-transform duration-500 ease-in-out";
// const sidebarOpen = "translate-x-0";
// const sidebarClosed = "translate-x-full";
// const overlayAnimation =
//     "fixed inset-0 bg-black bg-opacity-40 z-40 transition-opacity duration-500 ease-in-out";

// const Navbar = () => {
//     const selector = useSelector((store) => store.userReducer)
//     const [myConnections, setMyConnections] = useState([]);
//     const dispatch = useDispatch();
//     const navigate = useNavigate();
//     const [sidebarOpenState, setSidebarOpenState] = useState(false);
//     const [modal, setModal] = useState(false);
//     const [url, setUrl] = useState('');
//     const [caption, setCaption] = useState('');
//     const [loading, setLoading] = useState(false);
//     const [error, setError] = useState('');
//     const [success, setSuccess] = useState('');
//     const [notiModal, setNotiModal] = useState(false);
//     const [getNotifications, setGetNotifications] = useState([]);
//     const [allComments, setAllComments] = useState();
//     const [toast, setToast] = useState(null); // For toast message
//     const [readMap, setReadMap] = useState({}); // Track which notifications have been read locally

//     // Fetch notifications and comments
//     useEffect(() => {
//         const handleNotifications = async () => {
//             try {
//                 const allNotifications = await axios.get('https://insta-backend-k0i9.onrender.com/get-like-notifications', { withCredentials: true });
//                 setGetNotifications(allNotifications?.data?.Notification || []);
//             } catch (e) {
//                 setGetNotifications([]);
//             }
//         };
//         handleNotifications();

//         const handleCommentNotifications = async () => {
//             try {
//                 const allComments = await axios.get('https://insta-backend-k0i9.onrender.com/get-comments-notifications', { withCredentials: true });
//                 setAllComments(allComments?.data?.getAllNotifications);
//             } catch (e) {
//                 setAllComments([]);
//             }
//         }
//         handleCommentNotifications();
//     }, []);

//     const GetCount = async () => {
//         const getCountOfNoti = await axios.get('https://insta-backend-k0i9.onrender.com/get-like-notifications', { withCredentials: true })
//         console.log("getCountOfNoti", getCountOfNoti)
//     }

//     const handleProfileClick = () => {
//         setSidebarOpenState(true);
//     };

//     const handleCloseSidebar = () => {
//         setSidebarOpenState(false);
//     };

//     useEffect(() => {
//         const fetchConnections = async () => {
//             try {
//                 const connections = await axios.get(`https://insta-backend-k0i9.onrender.com/request/get/all`, { withCredentials: true });
//                 setMyConnections(connections?.data?.allRequests);
//             } catch (error) {
//                 setMyConnections([]);
//             }
//         };
//         fetchConnections();
//     }, []);

//     const handleLogout = async () => {
//         await axios.post("https://insta-backend-k0i9.onrender.com/logout", {}, { withCredentials: true });
//         dispatch(deleteUser());
//         dispatch(getUser(null))
//         localStorage.removeItem("token")
//         setSidebarOpenState(false);
//         navigate('/');
//     };

//     const handlePost = async () => {
//         setLoading(true);
//         setError('');
//         setSuccess('');
//         try {
//             await axios.post(
//                 `https://insta-backend-k0i9.onrender.com/post-image/${selector._id}`,
//                 { url, caption },
//                 { withCredentials: true }
//             );
//             setSuccess('Image posted successfully!');
//             setUrl('');
//             setTimeout(() => {
//                 setModal(false);
//                 setSuccess('');
//             }, 1200);
//         } catch (err) {
//             setError(err?.response?.data?.message || 'Failed to post image.');
//         } finally {
//             setLoading(false);
//         }
//     };

//     const handleModalClose = () => {
//         setModal(false);
//         setUrl('');
//         setError('');
//         setSuccess('');
//     };

//     // Show only unread notifications count
//     const unreadNotifications = getNotifications?.filter(n => n?.isRead === false);

//     // Handle read notification
//     const handleRead = async (postid, notificationId) => {
//         try {
//             await axios.post(`https://insta-backend-k0i9.onrender.com/read-comment/${postid}`, {}, { withCredentials: true });
//             // Update local state to mark as read
//             setGetNotifications(prev =>
//                 prev.map(n =>
//                     n._id === notificationId ? { ...n, isRead: true } : n
//                 )
//             );
//             setReadMap(prev => ({ ...prev, [notificationId]: true }));
//             setToast("Comment readed successfully.");
//             setTimeout(() => setToast(null), 2000);
//         } catch (e) {
//             setToast("Failed to mark as read.");
//             setTimeout(() => setToast(null), 2000);
//         }
//     }

//     console.log(getNotifications)
//     const onlyTrue = getNotifications.filter((fil) => fil.isRead === false)
//     console.log("onlyTrue", onlyTrue)
//     return (
//         <>
//             {toast && <Toast message={toast} onClose={() => setToast(null)} />}
//             <nav className="navbar bg-white shadow-md px-4 py-2 flex items-center justify-between sticky top-0 z-30">
//                 <div className="flex items-center gap-6">
//                     <button
//                         className="text-2xl font-extrabold text-purple-700 tracking-tight hover:text-purple-900 transition"
//                         onClick={() => navigate('/timeline')}
//                         style={{ fontFamily: 'Montserrat, sans-serif' }}
//                     >
//                         FellowDevs
//                     </button>
//                     <div className="relative inline-block">
//                         <button
//                             className="text-base font-medium text-blue-600 hover:text-blue-800 transition px-3 py-1 rounded-md bg-blue-50 hover:bg-blue-100"
//                             onClick={() => navigate('/new-connections')}
//                         >
//                             New Connections
//                         </button>
//                         <span
//                             className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center border-2 border-white shadow"
//                             style={{ minWidth: '20px', minHeight: '20px' }}
//                         >
//                             {myConnections?.length}
//                         </span>
//                     </div>

//                     <button
//                         className="text-base font-medium text-purple-600 hover:text-purple-800 transition px-3 py-1 rounded-md bg-purple-50 hover:bg-purple-100"
//                         onClick={() => navigate('/my-connections')}
//                     >
//                         My Connections
//                     </button>

//                     <button
//                         className="text-base font-medium text-purple-600 hover:text-purple-800 transition px-3 py-1 rounded-md bg-purple-50 hover:bg-purple-100"
//                         onClick={() => navigate('/core')}
//                     >
//                         Get New Profiles
//                     </button>

//                     <button
//                         className="text-base font-medium text-purple-600 hover:text-purple-800 transition px-3 py-1 rounded-md bg-purple-50 hover:bg-purple-100"
//                         onClick={() => setModal(true)}
//                     >
//                         Post
//                     </button>
//                 </div>
//                 {selector && (
//                     <div className='flex gap-4 items-center'>
//                         <div className="relative flex items-center">
//                             <button
//                                 className="relative focus:outline-none"
//                                 onClick={() => setNotiModal(true)}
//                                 aria-label="Show notifications"
//                                 style={{ lineHeight: 0 }}
//                             >
//                                 <FaBell
//                                     className="text-black cursor-pointer"
//                                     size={24}
//                                 />
                                
//                                     <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center border-2 border-white shadow"
//                                         style={{ minWidth: '20px', minHeight: '20px', fontSize: '0.75rem' }}>
//                                         {onlyTrue.length}
//                                     </span>
                                
//                             </button>
//                         </div>
//                         <span className="hidden sm:block text-gray-700 font-medium">
//                             Welcome, <span className="text-purple-700">{selector?.firstName}</span>
//                         </span>
//                         <div className="btn btn-ghost btn-circle avatar" onClick={handleProfileClick} style={{ cursor: 'pointer' }}>
//                             <div className="w-10 h-10 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2 transition-transform duration-200 hover:scale-105 overflow-hidden bg-gray-100">
//                                 <img
//                                     alt="Profile"
//                                     src={selector.profileUrl || "https://ui-avatars.com/api/?name=" + (selector?.firstName || "U")}
//                                     className="object-cover w-full h-full"
//                                 />
//                             </div>
//                         </div>
//                     </div>
//                 )}
//             </nav>

// //             {sidebarOpenState && (
//                 <div
//                     className={overlayAnimation}
//                     style={{ animation: 'fadeInOverlay 0.5s' }}
//                     onClick={handleCloseSidebar}
//                 ></div>
//             )}

// //             <aside
//                 className={`${sidebarAnimation} ${sidebarOpenState ? sidebarOpen : sidebarClosed}`}
//                 style={{ boxShadow: '0 0 40px 0 rgba(80,80,120,0.15)' }}
//             >
//                 <div className="flex flex-col h-full">
//                     <div className="flex items-center justify-between px-6 py-5 border-b bg-gradient-to-r from-purple-50 to-blue-50">
//                         <div className="flex items-center gap-3">
//                             <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-purple-300 shadow bg-gray-100"
//                                 onClick={() => navigate('/my-pf')}
//                             >
//                                 <img
//                                     src={selector?.profileUrl || "https://ui-avatars.com/api/?name=" + (selector?.firstName || "U")}
//                                     alt="Profile"
//                                     className="object-cover w-full h-full"
//                                 />
//                             </div>
//                             <div>
//                                 <div className="font-bold text-lg text-blue-700">{selector?.firstName} {selector?.secondName}</div>
//                                 <div className="text-xs text-gray-500">{selector?.emailId}</div>
//                             </div>
//                         </div>
//                         <button
//                             className="btn btn-sm btn-circle btn-ghost text-xl"
//                             onClick={handleCloseSidebar}
//                             aria-label="Close sidebar"
//                         >
//                             &times;
//                         </button>
//                     </div>
//                     <div className="flex-1 px-6 py-6 flex flex-col gap-4">
//                         <div>
//                             <div className="font-semibold text-gray-700 mb-1">Skills:</div>
//                             <div className="flex flex-wrap gap-2">
//                                 {selector?.skills && selector.skills.length > 0 ? (
//                                     selector.skills.map((skill, i) => (
//                                         <span
//                                             key={i}
//                                             className="px-3 py-1 bg-gradient-to-r from-blue-400 to-purple-400 text-white rounded-full text-xs font-semibold shadow"
//                                             style={{ animation: `skillPop 0.4s ${i * 0.08}s both` }}
//                                         >
//                                             {skill}
//                                         </span>
//                                     ))
//                                 ) : (
//                                     <span className="text-gray-400 italic">No skills added yet.</span>
//                                 )}
//                             </div>
//                         </div>
//                         <div className="mt-2 text-sm text-gray-600">
//                             <div className="flex items-center gap-2 mb-1">
//                                 <span className="font-semibold">Gender:</span>
//                                 <span>{selector?.gender || "N/A"}</span>
//                             </div>
//                             <div className="flex items-center gap-2 mb-1">
//                                 <span className="font-semibold">Lives in:</span>
//                                 <span>{selector?.liveIn || "N/A"}</span>
//                             </div>
//                             <div className="flex items-center gap-2 mb-1">
//                                 <span className="font-semibold">Hometown:</span>
//                                 <span>{selector?.hometown || "N/A"}</span>
//                             </div>
//                             <div className="flex items-center gap-2 mb-1">
//                                 <span className="font-semibold">Education:</span>
//                                 <span>{selector?.education || "N/A"}</span>
//                             </div>
//                             <div className="flex items-center gap-2 mb-1">
//                                 <span className="font-semibold">Languages:</span>
//                                 <span>
//                                     {selector?.languagesKnown && selector.languagesKnown.length > 0
//                                         ? selector.languagesKnown.join(", ")
//                                         : "N/A"}
//                                 </span>
//                             </div>
//                         </div>
//                         <div className="mt-4 text-xs text-gray-400">
//                             Joined: {selector?.createdAt ? new Date(selector.createdAt).toLocaleDateString() : ''}
//                         </div>
//                     </div>
//                     <div className="px-6 py-4 border-t flex flex-col gap-2 bg-gradient-to-r from-purple-50 to-blue-50">
//                         <button
//                             className="btn btn-outline btn-primary w-full"
//                             onClick={() => {
//                                 setSidebarOpenState(false);
//                                 navigate('/update-my-profile');
//                             }}
//                         >
//                             Update My Profile
//                         </button>
//                         <button
//                             className="btn btn-outline btn-error w-full"
//                             onClick={handleLogout}
//                         >
//                             Logout
//                         </button>
//                     </div>
//                 </div>
//             </aside>
// //             <style>
//                 {`
//                 @keyframes fadeInOverlay {
//                     from { opacity: 0; }
//                     to { opacity: 1; }
//                 }
//                 @keyframes skillPop {
//                     0% { transform: scale(0.7);}
//                     80% { transform: scale(1.1);}
//                     100% { transform: scale(1);}
//                 }
//                 @keyframes modalFadeIn {
//                     from { opacity: 0; transform: translateY(40px);}
//                     to { opacity: 1; transform: translateY(0);}
//                 }
//                 `}
//             </style>
// //             {modal && (
//                 <>
// //                     <div
//                         className="fixed inset-0 bg-black bg-opacity-50 z-50 animate-fadeInOverlay"
//                         onClick={handleModalClose}
//                     ></div>
// //                     <div className="fixed inset-0 z-50 flex items-center justify-center">
//                         <div
//                             className="bg-white rounded-xl shadow-2xl p-8 w-full max-w-md mx-auto flex flex-col gap-5 relative animate-modalFadeIn"
//                             style={{ animation: 'modalFadeIn 0.4s cubic-bezier(0.23, 1, 0.32, 1) both' }}
//                             onClick={e => e.stopPropagation()}
//                         >
//                             <button
//                                 className="absolute top-3 right-3 text-gray-400 hover:text-gray-700 text-2xl font-bold focus:outline-none"
//                                 onClick={handleModalClose}
//                                 aria-label="Close modal"
//                                 type="button"
//                             >
//                                 &times;
//                             </button>
//                             <h2 className="text-xl font-bold text-purple-700 mb-2 text-center">Post an Image</h2>
//                             <input
//                                 type="text"
//                                 placeholder="Paste image URL here"
//                                 value={url}
//                                 onChange={(e) => setUrl(e.target.value)}
//                                 className="w-full px-4 py-2 border border-purple-200 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-400 transition"
//                                 disabled={loading}
//                             />
//                             <input
//                                 type="text"
//                                 placeholder="Paste image URL here"
//                                 value={caption}
//                                 onChange={(e) => setCaption(e.target.value)}
//                                 className="w-full px-4 py-2 border border-purple-200 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-400 transition"
//                                 disabled={loading}
//                             />
//                             {url && (
//                                 <div className="flex justify-center my-2">
//                                     <img
//                                         src={url}
//                                         alt="Preview"
//                                         className="max-h-40 rounded shadow border border-purple-100"
//                                         onError={e => { e.target.style.display = 'none'; }}
//                                     />
//                                 </div>
//                             )}
//                             {error && <div className="text-red-600 text-sm text-center">{error}</div>}
//                             {success && <div className="text-green-600 text-sm text-center">{success}</div>}
//                             <div className="flex gap-3 mt-2">
//                                 <button
//                                     className="flex-1 py-2 rounded-md bg-purple-600 text-white font-semibold hover:bg-purple-700 transition disabled:opacity-60"
//                                     onClick={handlePost}
//                                     disabled={loading || !url}
//                                 >
//                                     {loading ? (
//                                         <span className="flex items-center justify-center gap-2">
//                                             <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24">
//                                                 <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
//                                                 <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"></path>
//                                             </svg>
//                                             Posting...
//                                         </span>
//                                     ) : (
//                                         "Post"
//                                     )}
//                                 </button>
//                                 <button
//                                     className="flex-1 py-2 rounded-md bg-gray-200 text-gray-700 font-semibold hover:bg-gray-300 transition"
//                                     onClick={handleModalClose}
//                                     disabled={loading}
//                                     type="button"
//                                 >
//                                     Cancel
//                                 </button>
//                             </div>
//                         </div>
//                     </div>
//                 </>
//             )}

// //             {notiModal && (
//                 <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
//                     <div className="relative bg-white rounded-lg shadow-lg w-full max-w-md mx-auto p-6">
//                         <button
//                             className="absolute top-2 right-2 text-gray-400 hover:text-gray-700 text-xl font-bold focus:outline-none"
//                             onClick={() => setNotiModal(false)}
//                             aria-label="Close"
//                         >
//                             &times;
//                         </button>
//                         <h2 className="text-lg font-semibold text-purple-700 mb-4 flex items-center gap-2">
//                             <FaBell className="text-purple-500" /> Notifications
//                         </h2>
//                         <div className="max-h-60 overflow-y-auto space-y-3">
//                             {getNotifications && getNotifications.length > 0 ? (
//                                 getNotifications.map((notification, index) => (
//                                     <div
//                                         key={index}
//                                         className="bg-purple-50 border border-purple-200 rounded-md px-4 py-2 text-gray-800 flex items-center"
//                                     >
//                                         <span className="text-purple-600 mr-2">•</span>
//                                         <div>
//                                             <p>{notification?.message}</p>
//                                             <p className='text-[12px]'>{new Date(notification?.createdAt).toLocaleString()}</p>
//                                         </div>
// //                                         <button
//                                             style={{
//                                                 visibility: (notification?.isRead || readMap[notification._id]) ? 'hidden' : 'visible',
//                                                 width: (notification?.isRead || readMap[notification._id]) ? 0 : 'auto',
//                                                 padding: (notification?.isRead || readMap[notification._id]) ? 0 : undefined,
//                                                 marginLeft: 'auto'
//                                             }}
//                                             onClick={() => handleRead(notification?.postId, notification?._id)}
//                                         >
//                                             Mark as Read
//                                         </button>
//                                     </div>
//                                 ))
//                             ) : (
//                                 <div className="text-gray-400 text-center py-8">
//                                     No notifications yet.
//                                 </div>
//                             )}
//                         </div>
//                     </div>
//                 </div>
//             )}
//         </>
//     )
// }

// export default Navbar





import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { deleteUser, getUser } from '../redux/userSlice';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { FaBell } from 'react-icons/fa';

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

    useEffect(() => {
        const fetchConnections = async () => {
            try {
                const connections = await axios.get(`https://insta-backend-k0i9.onrender.com/request/get/all`, { withCredentials: true });
                setMyConnections(connections?.data?.allRequests);
            } catch (error) {
                setMyConnections([]);
            }
        };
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

    const handlePost = async () => {
        setLoading(true);
        setError('');
        setSuccess('');
        try {
            await axios.post(
                `https://insta-backend-k0i9.onrender.com/post-image/${selector._id}`,
                { url, caption },
                { withCredentials: true }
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
                                    {myConnections?.length > 0 && (
                                        <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full h-6 w-6 flex items-center justify-center border-2 border-white shadow-lg">
                                            {myConnections?.length}
                                        </span>
                                    )}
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
                                
                                <span className="hidden lg:block text-gray-700 font-medium">
                                    Welcome, <span className="text-indigo-600 font-semibold">{selector?.firstName}</span>
                                </span>
                                
                                <div 
                                    className="w-12 h-12 rounded-full overflow-hidden border-2 border-indigo-200 shadow-lg cursor-pointer transition-all duration-200 hover:scale-105 hover:border-indigo-400"
                                    onClick={handleProfileClick}
                                >
                                    <img
                                        alt="Profile"
                                        src={selector.profileUrl || "https://ui-avatars.com/api/?name=" + (selector?.firstName || "U")}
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
                                    src={selector?.profileUrl || "https://ui-avatars.com/api/?name=" + (selector?.firstName || "U")}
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
                                        type="url"
                                        placeholder="https://example.com/your-image.jpg"
                                        value={url}
                                        onChange={(e) => setUrl(e.target.value)}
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
                            
                            {url && (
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