import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify';

const TimeLine = () => {
    const [getData, setGetData] = useState();
    const [likeLoading, setLikeLoading] = useState(null);
    const [currentUserId, setCurrentUserId] = useState(null);
    const [errors, setErrors] = useState();
    const [myConnections, setMyConnections] = useState([]);
    const [loading, setLoading] = useState(true);
    const [comments, setComments] = useState("");
    const [openCommentsModal, setOpenCommentsModal] = useState(false);
    const [modalComments, setModalComments] = useState([]);
    const [modalPost, setModalPost] = useState(null);
    const [modalUser, setModalUser] = useState(null);

    const navigate = useNavigate();
    const selector = useSelector((store) => store.userReducer)
    console.log(selector)

    // Fetch current user id from backend (or from localStorage if available)
    useEffect(() => {
        const fetchCurrentUser = async () => {
            try {
                const response = await axios.get('https://insta-backend-k0i9.onrender.com/getmy-profile', { withCredentials: true });
                setCurrentUserId(response.data._id);
            } catch (err) {
                setCurrentUserId(null);
            }
        };
        fetchCurrentUser();
    }, []);

    useEffect(() => {
        const fetchTimeline = async () => {
            try {
                const response = await axios.get('https://insta-backend-k0i9.onrender.com/timeline', { withCredentials: true })
                // Reverse the posts array for each user so newest posts come first
                const reversedData = (response.data.data || []).map(user => ({
                    ...user,
                    posts: user.posts ? [...user.posts].reverse() : []
                }));
                setGetData(reversedData)
                toast.success("The newly added post will appear first !", {
                    autoClose: 2000,
                    position: 'bottom-right'
                });
            } catch (err) {
                setGetData([]);
                toast.error("Failed to load timeline.", {
                    autoClose: 2000,
                    position: 'bottom-right'
                });
            }
        }
        fetchTimeline();
    }, [])


   
    const fetchAllComments = async () => {
      // await axios.get(`https://insta-backend-k0i9.onrender.com/get-all-comments/${}`)
    }


    const handleLike = async (postId, userId) => {
        setLikeLoading(postId);
        try {
            await axios.post(`https://insta-backend-k0i9.onrender.com/like/${postId}/${userId}`, {}, { withCredentials: true });
            // Refresh timeline to update like status
            const response = await axios.get('https://insta-backend-k0i9.onrender.com/timeline', { withCredentials: true });
            // Reverse the posts array for each user so newest posts come first
            const reversedData = (response.data.data || []).map(user => ({
                ...user,
                posts: user.posts ? [...user.posts].reverse() : []
            }));
            setGetData(reversedData);
        } catch (error) {
            setErrors(error.response?.data?.message || "Error liking post");
            toast.error(error.response?.data?.message || "Error liking post", {
                autoClose: 2000,
                position: 'bottom-right'
            });
        } finally {
            setLikeLoading(null);
        }
    };

    // Helper to check if post is liked by current user
    const isPostLikedByCurrentUser = (post) => {
        if (!currentUserId || !post.likes) return false;
        return post.likes.includes(currentUserId);
    };

    useEffect(() => {
        const fetchConnections = async () => {
            try {
                const connections = await axios.get(`https://insta-backend-k0i9.onrender.com/requests/connections`, { withCredentials: true });
                setMyConnections(connections.data.data || []);
            } catch (error) {
                setMyConnections([]);
            } finally {
                setLoading(false);
            }
        };
        fetchConnections();
    }, []);

    const handleComment = async (postId, userId) => {
        try {
            const isCommented = await axios.post(`https://insta-backend-k0i9.onrender.com/post/comment/${postId}/${userId}`, {
                comments,
            }, { withCredentials: true });
            if (isCommented) {
                setComments("");
                setErrors("");
                const response = await axios.get('https://insta-backend-k0i9.onrender.com/timeline', { withCredentials: true });
                const reversedData = (response.data.data || []).map(user => ({
                    ...user,
                    posts: user.posts ? [...user.posts].reverse() : []
                }));
                setGetData(reversedData);
                toast.success("Timeline updated!", {
                    autoClose: 2000,
                    position: 'bottom-right'
                });
            }
        } catch (err) {
            setErrors("Error posting comment");
            // console.log()
            toast.error(err.response.data.message, {
                autoClose: 2000,
                position: 'bottom-right'
            });
        }
    };

    setTimeout(() => {
        setErrors(null)
        console.log(errors)
    }, 2000)

    // Open modal to show all comments for a post
    const handleOpenCommentsModal = (post, user) => {
        setModalComments(post.comments || []);
        setModalPost(post);
        setModalUser(user);
        setOpenCommentsModal(true);
    };

    // Close modal
    const handleCloseCommentsModal = () => {
        setOpenCommentsModal(false);
        setModalComments([]);
        setModalPost(null);
        setModalUser(null);
    };

    return (
        <div className="flex min-h-screen bg-gradient-to-br from-indigo-50 via-white to-cyan-50">
            <aside className="hidden md:flex flex-col w-80 min-w-[280px] max-w-sm bg-white/90 backdrop-blur-sm border-r border-indigo-100 shadow-xl py-8 px-6 sticky top-0 h-screen overflow-y-auto">
                <div className="text-center mb-8">
                    <h3 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-2">
                        My Connections
                    </h3>
                    <p className="text-gray-600 text-sm">Your developer network</p>
                </div>
                
                {loading ? (
                    <div className="flex flex-col items-center py-12">
                        <div className="w-12 h-12 border-4 border-indigo-400 border-t-transparent rounded-full animate-spin mb-4"></div>
                        <p className="text-indigo-600 font-medium">Loading connections...</p>
                    </div>
                ) : myConnections.length === 0 ? (
                    <div className="text-center py-12">
                        <div className="text-4xl mb-4">👥</div>
                        <h4 className="text-lg font-semibold text-gray-800 mb-2">No Connections Yet</h4>
                        <p className="text-gray-500 text-sm">Start connecting with other developers!</p>
                    </div>
                ) : (
                    <ul className="flex flex-col gap-4">
                        {myConnections.map((res) => (
                            <li
                                key={res._id}
                                className="flex items-center gap-4 p-4 rounded-2xl hover:bg-indigo-50 transition-all duration-200 cursor-pointer group border border-transparent hover:border-indigo-200 hover:shadow-md"
                                onClick={() => navigate('/connections-profile', { state: { res } })}
                            >
                                <div className="relative">
                                    <img
                                        className="h-12 w-12 rounded-full object-cover border-2 border-indigo-200 shadow-lg group-hover:border-indigo-400 transition-colors"
                                        src={res.profileUrl || `https://ui-avatars.com/api/?name=${res.firstName || "U"}`}
                                        alt={res.firstName}
                                    />
                                    <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="font-semibold text-gray-800 group-hover:text-indigo-600 transition-colors">
                                        {res.firstName} {res.secondName}
                                    </p>
                                    <p className="text-xs text-gray-500 truncate">
                                        {res.about ? res.about.slice(0, 30) + "..." : "No bio available"}
                                    </p>
                                </div>
                            </li>
                        ))}
                    </ul>
                )}
            </aside>

            <main className="flex-1 flex flex-col items-center py-10 px-4 bg-gradient-to-br from-indigo-50/30 via-white to-cyan-50/30">
                <div className="w-full max-w-2xl">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-4">
                            Timeline
                        </h2>
                        <p className="text-gray-600 text-lg">Latest posts from your connections</p>
                    </div>
                    
                    {!getData ? (
                        <div className="flex flex-col items-center justify-center py-20">
                            <div className="w-16 h-16 border-4 border-indigo-400 border-t-transparent rounded-full animate-spin mb-6"></div>
                            <p className="text-xl text-indigo-600 font-medium animate-pulse">
                                Loading timeline...
                            </p>
                        </div>
                    ) : getData.length === 0 || getData.filter(user => user.posts && user.posts.length > 0).length === 0 ? (
                        <div className="text-center py-20">
                            <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-12 border border-white/20 shadow-xl">
                                <div className="text-6xl mb-4">📱</div>
                                <h3 className="text-2xl font-bold text-gray-800 mb-2">No Posts Yet</h3>
                                <p className="text-gray-600">No posts from your connections yet. Start connecting to see their updates!</p>
                            </div>
                        </div>
                    ) : (
                        <div className="flex flex-col gap-8">
                            {getData
                                .filter(user => user.posts && user.posts.length > 0)
                                .map((res, index) => (
                                    <div
                                        key={index}
                                        className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl border border-white/20 overflow-hidden hover:shadow-2xl transition-all duration-300"
                                    >
                                        {res.posts.map((post, i) => (
                                            <div key={i} className="flex flex-col">
                                                <div className="flex items-center px-6 py-4 bg-gradient-to-r from-indigo-50 to-purple-50">
                                                    <img
                                                        className="h-12 w-12 rounded-full object-cover border-2 border-indigo-200 shadow-lg"
                                                        src={res?.profileUrl || `https://ui-avatars.com/api/?name=${res?.firstName || "U"}`}
                                                        alt="profile"
                                                    />
                                                    <div className="ml-4 flex flex-col">
                                                        <span 
                                                            className="font-bold text-gray-900 text-base cursor-pointer hover:text-indigo-600 transition-colors"   
                                                            onClick={() => navigate('/connections-profile', { state: { res } })}
                                                        >
                                                            {res.firstName} {res.lastName}
                                                        </span>
                                                        <span className="text-sm text-gray-500">{new Date(post.postedAt || res.createdAt).toLocaleString()}</span>
                                                    </div>
                                                </div>
                                                {post.url && (
                                                    <div className="w-full bg-gray-100 flex items-center justify-center">
                                                        <img
                                                            src={post.url}
                                                            alt="user post"
                                                            className="w-full max-h-[500px] object-cover"
                                                        />
                                                    </div>
                                                )}
                                                <div className="flex items-center px-6 py-4 gap-6 bg-white/50">
                                                    <button
                                                        onClick={() => handleLike(post._id, res._id)}
                                                        className="focus:outline-none"
                                                        disabled={likeLoading === post._id}
                                                        aria-label={isPostLikedByCurrentUser(post) ? "Unlike" : "Like"}
                                                    >
                                                        {likeLoading === post._id ? (
                                                            <svg className="h-7 w-7 animate-spin text-purple-400" fill="none" viewBox="0 0 24 24">
                                                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"></path>
                                                            </svg>
                                                        ) : (
                                                            <svg
                                                                xmlns="http://www.w3.org/2000/svg"
                                                                className={`h-7 w-7 transition-colors duration-200 ${isPostLikedByCurrentUser(post) ? "text-red-500 fill-red-500" : "text-gray-400 fill-none"}`}
                                                                viewBox="0 0 24 24"
                                                                fill={isPostLikedByCurrentUser(post) ? "red" : "none"}
                                                                stroke={isPostLikedByCurrentUser(post) ? "red" : "currentColor"}
                                                                strokeWidth={2}
                                                                strokeLinecap="round"
                                                                strokeLinejoin="round"
                                                            >
                                                                <path d="M12 21C12 21 4 13.5 4 8.5C4 5.42 6.42 3 9.5 3C11.24 3 12.91 3.81 14 5.08C15.09 3.81 16.76 3 18.5 3C21.58 3 24 5.42 24 8.5C24 13.5 16 21 16 21H12Z" />
                                                            </svg>
                                                        )}
                                                    </button>
                                                    <span className="text-sm text-gray-700 font-medium select-none">
                                                        {post.likes && post.likes.length > 0 ? `${post.likes.length} like${post.likes.length > 1 ? "s" : ""}` : "0 likes"}
                                                    </span>
                                                    <p className='text-red-600 text-xs mt-1'>{errors}</p>
                                                    <span
                                                        className="flex items-center text-sm text-gray-700 font-medium select-none cursor-pointer hover:underline"
                                                        onClick={() => handleOpenCommentsModal(post, res)}
                                                        title="Show all comments"
                                                    >
                                                        <svg
                                                            xmlns="http://www.w3.org/2000/svg"
                                                            className="h-6 w-6 mr-1 text-blue-400"
                                                            fill="none"
                                                            viewBox="0 0 24 24"
                                                            stroke="currentColor"
                                                            strokeWidth={2}
                                                        >
                                                            <path strokeLinecap="round" strokeLinejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M21 12c0 4.418-4.03 8-9 8a9.77 9.77 0 01-4-.8l-4 1 1-3.2A7.96 7.96 0 013 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                                                        </svg>
                                                        {post.comments && post.comments.length > 0
                                                            ? `${post.comments.length} comment${post.comments.length > 1 ? "s" : ""}`
                                                            : "0 comments"}
                                                    </span>
                                                </div>
                                                {post.caption && (
                                                    <div className="px-6 py-4 bg-white/30">
                                                        <span className="font-bold text-gray-900 text-base">{res.firstName} </span>
                                                        <span className="text-gray-800 text-base break-words leading-relaxed">{post.caption}</span>
                                                    </div>
                                                )}
                                                <div className="px-6 pb-6 bg-white/20">
                                                    <form
                                                        className="flex items-center gap-3 mt-4"
                                                        onSubmit={e => {
                                                            e.preventDefault();
                                                            handleComment(post._id, res._id);
                                                        }}
                                                    >
                                                        <input
                                                            value={comments}
                                                            onChange={(e) => setComments(e.target.value)}
                                                            placeholder="Add a comment..."
                                                            className="flex-1 border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent bg-white/80 backdrop-blur-sm text-gray-800 placeholder-gray-500"
                                                        />
                                                        <button
                                                            type="submit"
                                                            className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-xl hover:from-indigo-700 hover:to-purple-700 transition-all duration-200 transform hover:scale-105"
                                                        >
                                                            Post
                                                        </button>
                                                    </form>
                                                   
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ))}
                        </div>
                    )}
                </div>
                {openCommentsModal && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
                        <div className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl max-w-md w-full relative border border-white/20">
                            <button
                                className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 text-2xl font-bold transition-colors"
                                onClick={handleCloseCommentsModal}
                                aria-label="Close"
                            >
                                &times;
                            </button>
                            
                            <div className="p-6 border-b border-gray-200">
                                <h3 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                                    Comments
                                </h3>
                            </div>
                            
                            <div className="p-6">
                                {modalComments.length === 0 ? (
                                    <div className="text-center py-12">
                                        <div className="text-4xl mb-4">💬</div>
                                        <h4 className="text-lg font-semibold text-gray-800 mb-2">No Comments Yet</h4>
                                        <p className="text-gray-500">Be the first to comment!</p>
                                    </div>
                                ) : (
                                    <ul className="max-h-80 overflow-y-auto space-y-4">
                                        {modalComments.map((comment, idx) => (
                                            <li key={idx} className="p-4 bg-gray-50 rounded-xl border border-gray-200">
                                                <div className="text-gray-800 text-sm leading-relaxed break-words">
                                                    {comment}
                                                </div>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </div>
                        </div>
                    </div>
                )}
                <style>
                    {`
                @keyframes fadeInUp {
                    0% { opacity: 0; transform: translateY(40px);}
                    100% { opacity: 1; transform: translateY(0);}
                }
                .animate-fadeInUp {
                    animation: fadeInUp 0.7s cubic-bezier(0.23, 1, 0.32, 1) both;
                }
                `}
                </style>
            </main>
        </div>
    )
}

export default TimeLine