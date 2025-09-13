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
        <div className="flex min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
            {/* Left: Connections List */}
            <aside className="hidden md:flex flex-col w-72 min-w-[220px] max-w-xs bg-white/80 border-r border-purple-100 shadow-lg py-8 px-4 sticky top-0 h-screen overflow-y-auto">
                <h3 className="text-xl font-bold text-purple-700 mb-6 text-center">My Connections</h3>
                {loading ? (
                    <div className="flex flex-col items-center py-8">
                        <div className="w-10 h-10 border-4 border-purple-400 border-t-transparent rounded-full animate-spin mb-2"></div>
                        <p className="text-gray-500 text-sm">Loading...</p>
                    </div>
                ) : myConnections.length === 0 ? (
                    <div className="text-gray-400 text-center text-base mt-8">No connections yet.</div>
                ) : (
                    <ul className="flex flex-col gap-4">
                        {myConnections.map((res) => (
                            <li
                                key={res._id}
                                className="flex items-center gap-3 p-2 rounded-lg hover:bg-purple-50 transition cursor-pointer"
                                onClick={() => navigate('/connections-profile', { state: { res } })}
                            >
                                <img
                                    className="h-10 w-10 rounded-full object-cover border-2 border-purple-200 shadow"
                                    src={res.profileUrl || `https://ui-avatars.com/api/?name=${res.firstName || "U"}`}
                                    alt={res.firstName}
                                />
                                <div>
                                    <p className="font-semibold text-gray-800">{res.firstName} {res.secondName}</p>
                                    <p className="text-xs text-gray-400">{res.about ? res.about.slice(0, 24) : "No bio"}</p>
                                </div>
                            </li>
                        ))}
                    </ul>
                )}
            </aside>

            {/* Right: Timeline */}
            <main className="flex-1 flex flex-col items-center py-10 px-2 bg-[#fafafa]">
                <div className="w-full max-w-xl">
                    {/* <h2 className="text-3xl font-bold text-center text-blue-700 mb-8">Latest Posts Of Your Connections</h2> */}
                    {!getData ? (
                        <div className="flex flex-col items-center justify-center mt-20">
                            <div className="w-14 h-14 border-4 border-purple-400 border-t-transparent rounded-full animate-spin mb-4"></div>
                            <p className="text-lg text-purple-600 font-medium animate-pulse">
                                Loading timeline...
                            </p>
                        </div>
                    ) : getData.length === 0 || getData.filter(user => user.posts && user.posts.length > 0).length === 0 ? (
                        <div className="text-center text-gray-500 text-lg mt-12">No posts from your connections yet.</div>
                    ) : (
                        <div className="flex flex-col gap-8">
                            {getData
                                .filter(user => user.posts && user.posts.length > 0)
                                .map((res, index) => (
                                    <div
                                        key={index}
                                        className="bg-white rounded-2xl w-[900px] shadow-md border border-gray-200 max-w-xl mx-auto mb-8 animate-fadeInUp"
                                    >
                                        {res.posts.map((post, i) => (
                                            <div key={i} className="flex flex-col ">
                                                {/* Header */}
                                                <div className="flex items-center px-4 py-3">
                                                    <img
                                                        className="h-10 w-10 rounded-full object-cover border border-gray-300"
                                                        src={res?.profileUrl || `https://ui-avatars.com/api/?name=${res?.firstName || "U"}`}
                                                        alt="profile"
                                                    />
                                                    <div className="ml-3 flex flex-col">
                                                        <span className="font-semibold text-gray-900 text-sm"   
                                                        onClick={() => navigate('/connections-profile', { state: { res } })}
                                                        >{res.firstName} {res.lastName}</span>
                                                        <span className="text-xs text-gray-400">{new Date(post.postedAt || res.createdAt).toLocaleString()}</span>
                                                    </div>
                                                </div>
                                                {/* Post Image */}
                                                {post.url && (
                                                    <div className="w-full bg-black flex items-center justify-center">
                                                        <img
                                                            src={post.url}
                                                            alt="user post"
                                                            className="w-full max-h-[420px] object-cover"
                                                        />
                                                    </div>
                                                )}
                                                {/* Post Actions */}
                                                <div className="flex items-center px-4 py-2 gap-4">
                                                    {/* Like Button and Count */}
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
                                                    {/* Comment Icon and Count */}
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
                                                {/* Caption */}
                                                {post.caption && (
                                                    <div className="px-4 pb-2">
                                                        <span className="font-semibold text-gray-900 text-sm">{res.firstName} </span>
                                                        <span className="text-gray-800 text-sm break-words">{post.caption}</span>
                                                    </div>
                                                )}
                                                {/* Comments Section */}
                                                <div className="px-4 pb-4">
                                                    <form
                                                        className="flex items-center gap-2 mt-2"
                                                        onSubmit={e => {
                                                            e.preventDefault();
                                                            handleComment(post._id, res._id);
                                                        }}
                                                    >
                                                        <input
                                                            value={comments}
                                                            onChange={(e) => setComments(e.target.value)}
                                                            placeholder="Add a comment..."
                                                            className="flex-1 border border-gray-200 rounded-full px-4 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-purple-200 bg-gray-50 text-black italic"
                                                        />
                                                        <button
                                                            type="submit"
                                                            className="text-purple-600 font-semibold px-3 py-1 rounded-full hover:bg-purple-50 transition"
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
                {/* Comments Modal */}
                {openCommentsModal && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
                        <div className="bg-white rounded-xl shadow-lg max-w-md w-full p-6 relative">
                            <button
                                className="absolute top-2 right-2 text-gray-400 hover:text-gray-700 text-2xl font-bold"
                                onClick={handleCloseCommentsModal}
                                aria-label="Close"
                            >
                                &times;
                            </button>
                            <h3 className="text-lg font-bold text-purple-700 mb-4"
                            
                            >Comments</h3>
                            {modalComments.length === 0 ? (
                                <div className="text-gray-500 text-center py-8">No comments yet.</div>
                            ) : (
                                <ul className="max-h-72 overflow-y-auto flex flex-col gap-4">
                                    {modalComments.map((comment, idx) => (
                                        <li key={idx} className="flex items-start gap-3 border-b border-gray-100 pb-2">
                                            {/* <img
                                                className="h-8 w-8 rounded-full object-cover border border-purple-200"
                                                src={
                                                    (selector.profileUrl )
                                                }
                                                alt="user"
                                            /> */}
                                            <div className='flex items-center justify-center'>
                                                <span className="font-semibold text-gray-800 text-sm">
                                                </span>
                                                {/* <span className="text-xs text-gray-400 ml-2">
                                                    {comment?.createdAt
                                                        ? new Date(comment.createdAt).toLocaleString()
                                                        : ""}
                                                </span> */}
                                                <div className="text-gray-700 text-sm mt-1 break-words ">
                                                    {comment}
                                                </div>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    </div>
                )}
                {/* Animations */}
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