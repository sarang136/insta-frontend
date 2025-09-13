import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { MdDelete } from 'react-icons/md';
import { useSelector } from 'react-redux';
import { toast } from 'react-toastify';

const MyFullProfile = () => {
    const selector = useSelector((store) => store.userReducer);
    const [myConnections, setMyConnections] = useState([]);
    const [loading, setLoading] = useState(true);
    const [modalOpen, setModalOpen] = useState(false);
    const [selectedPost, setSelectedPost] = useState(null);

    // New state for connections modal
    const [connectionsModalOpen, setConnectionsModalOpen] = useState(false);

    // State for delete confirmation modal
    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    const [deletingPostId, setDeletingPostId] = useState(null);
    const [deleteLoading, setDeleteLoading] = useState(false);

    // State for posts (to refetch after delete)
    const [posts, setPosts] = useState(null);
    const [postsLoading, setPostsLoading] = useState(false);

    // Fetch connections
    useEffect(() => {
        const fetchConnections = async () => {
            try {
                const connections = await axios.get(`https://insta-backend-k0i9.onrender.com/requests/connections`, { withCredentials: true });
                setMyConnections(connections?.data?.data || []);
            } catch (error) {
                setMyConnections([]);
            } finally {
                setLoading(false);
            }
        };
        fetchConnections();
    }, []);

    // Fetch posts for this user
    const fetchPosts = async () => {
        if (!selector?._id) return;
        setPostsLoading(true);
        try {
            // Get the latest user data (including posts)
            const res = await axios.get(`https://insta-backend-k0i9.onrender.com/profile/${selector._id}`, { withCredentials: true });
            setPosts(res?.data?.data?.posts || []);
        } catch (err) {
            setPosts([]);
        } finally {
            setPostsLoading(false);
        }
    };

    // On mount or selector change, set posts
    useEffect(() => {
        if (selector?.posts) {
            setPosts(selector.posts);
        }
    }, [selector]);

    // If posts are null, fallback to selector.posts
    const postsToShow = posts !== null ? posts : selector?.posts || [];

    if (!selector) {
        return (
            <div className="flex justify-center items-center h-screen">
                <span className="text-lg text-gray-500">Loading profile...</span>
            </div>
        );
    }

    const handlePostClick = (post) => {
        setSelectedPost(post);
        setModalOpen(true);
    };

    const closeModal = () => {
        setModalOpen(false);
        setSelectedPost(null);
    };

    // Handlers for connections modal
    const openConnectionsModal = () => setConnectionsModalOpen(true);
    const closeConnectionsModal = () => setConnectionsModalOpen(false);

    // Open delete confirmation modal
    const openDeleteModal = (postId) => {
        setDeletingPostId(postId);
        setDeleteModalOpen(true);
    };

    // Close delete confirmation modal
    const closeDeleteModal = () => {
        setDeletingPostId(null);
        setDeleteModalOpen(false);
    };

    // Handle delete post with confirmation
    const handleConfirmDelete = async () => {
        if (!deletingPostId) return;
        setDeleteLoading(true);
        try {
            await axios.post(`https://insta-backend-k0i9.onrender.com/delete-post/${deletingPostId}`, {}, { withCredentials: true });
            toast.success('Post Deleted Successfully!');
            // Refetch posts
            // await fetchPosts();
            closeDeleteModal();
        } catch (error) {
            toast.error('Failed to delete post.');
        } finally {
            setDeleteLoading(false);
        }
    };

    return (
        <div className="max-w-3xl mx-auto py-10 px-4 ">
            {/* Profile Header */}
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-8 mb-8">
                <img
                    className="h-36 w-36 sm:h-48 sm:w-48 rounded-full object-cover border-4 border-purple-300 shadow-lg"
                    src={selector?.profileUrl || `https://ui-avatars.com/api/?name=${selector?.firstName || "U"}`}
                    alt="Profile"
                />
                <div className="flex-1 flex flex-col gap-2">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 mb-2">
                        <span className="text-2xl font-bold ">{selector?.firstName} {selector?.secondName}</span>
                        <div className="flex gap-6 text-center">
                            <div>
                                <span className="font-bold text-lg">{postsToShow.length || 0}</span>
                                <div className="text-xs ">Posts</div>
                            </div>
                            <div
                                onClick={openConnectionsModal}
                            >
                                {/* Make connections count clickable */}
                                <span
                                    className="font-bold text-lg cursor-pointer text-blue-700 hover:underline"
                                    title="View Connections"
                                >
                                    {myConnections.length}
                                </span>
                                <div className="text-xs ">Connections</div>
                            </div>
                        </div>
                    </div>
                    <div className=" text-sm mb-1">
                        <span className="font-semibold">About: </span>
                        {selector?.about || <span className="italic text-gray-400">No bio yet.</span>}
                    </div>
                    <div className="flex flex-wrap gap-2 mb-1">
                        <span className="font-semibold ">Languages:</span>
                        {selector?.languagesKnown && selector.languagesKnown.length > 0 ? (
                            selector.languagesKnown.map((lang, idx) => (
                                <span key={idx} className="bg-purple-100 text-purple-700 px-2 py-0.5 rounded text-xs">{lang}</span>
                            ))
                        ) : (
                            <span className="italic ">N/A</span>
                        )}
                    </div>
                    <div className="flex flex-wrap gap-4 text-sm ">
                        <span><span className="font-semibold">Live in:</span> {selector?.liveIn || "N/A"}</span>
                        <span><span className="font-semibold">Working in:</span> {selector?.workingIn || "N/A"}</span>
                    </div>
                </div>
            </div>

            {/* Divider */}
            <div className="border-b border-gray-200 mb-6"></div>

            {/* Posts Grid */}
            <div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    {postsLoading ? (
                        <div className="col-span-3 flex justify-center items-center py-10">
                            <div className="w-10 h-10 border-4 border-purple-400 border-t-transparent rounded-full animate-spin"></div>
                        </div>
                    ) : postsToShow && postsToShow.length > 0 ? (
                        postsToShow.map((post, idx) => (
                            <div
                                key={idx}
                                className="relative group aspect-square bg-gray-100 rounded-lg overflow-hidden shadow hover:shadow-lg transition cursor-pointer"
                                onClick={() => handlePostClick(post)}
                            >
                                <img
                                    src={post?.url}
                                    alt={post?.caption || "Post"}
                                    className="object-cover w-full h-full transition-transform duration-200 group-hover:scale-105"
                                />
                                {/* Delete button in left bottom corner */}
                                <button
                                    className="absolute left-2 bottom-2 z-20 bg-black bg-opacity-60 rounded-full p-2 text-white hover:bg-red-600 hover:text-white transition-opacity opacity-80 hover:opacity-100"
                                    onClick={e => {
                                        e.stopPropagation();
                                        openDeleteModal(post._id);
                                    }}
                                    title="Delete Post"
                                >
                                    <MdDelete className="w-5 h-5" />
                                </button>
                                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 flex flex-col justify-center items-center opacity-0 group-hover:opacity-100 transition">
                                    <div className="flex gap-4 text-white font-semibold text-sm">
                                        <span className="flex items-center gap-1">
                                            <svg className="w-5 h-5 fill-current" viewBox="0 0 20 20"><path d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" /></svg>
                                            {post?.likes?.length || 0}
                                        </span>
                                        <span className="flex items-center gap-1">
                                            <svg className="w-5 h-5 fill-current" viewBox="0 0 20 20"><path d="M18 10c0 3.866-3.582 7-8 7a8.96 8.96 0 01-4.688-1.313L2 17l1.313-4.688A8.96 8.96 0 012 10c0-3.866 3.582-7 8-7s8 3.134 8 7z" /></svg>
                                            {post?.comments?.length || 0}
                                        </span>
                                    </div>
                                    {post?.caption && (
                                        <div className="mt-2 text-xs text-center px-2 text-white truncate w-full">{post.caption}</div>
                                    )}
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="col-span-3 text-center text-gray-400 py-10">
                            No posts yet.
                        </div>
                    )}
                </div>
            </div>

            {/* Delete Confirmation Modal */}
            {deleteModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60 animate-fadeIn">
                    <div className="bg-white rounded-lg shadow-2xl max-w-sm w-full p-6 relative animate-scaleIn">
                        <button
                            className="absolute top-2 right-2 text-gray-600 hover:text-red-500 text-2xl font-bold z-10"
                            onClick={closeDeleteModal}
                            aria-label="Close"
                            disabled={deleteLoading}
                        >
                            &times;
                        </button>
                        <div className="flex flex-col items-center">
                            <div className="mb-4">
                                <MdDelete className="w-12 h-12 text-red-500 animate-bounce" />
                            </div>
                            <h2 className="text-lg font-bold mb-2 text-black text-center">Delete Post?</h2>
                            <p className="text-gray-600 text-center mb-6">Are you sure you want to delete this post? This action cannot be undone.</p>
                            <div className="flex gap-4">
                                <button
                                    className="px-5 py-2 rounded bg-gray-200 text-gray-700 font-semibold hover:bg-gray-300 transition"
                                    onClick={closeDeleteModal}
                                    disabled={deleteLoading}
                                >
                                    Cancel
                                </button>
                                <button
                                    className={`px-5 py-2 rounded bg-red-600 text-white font-semibold hover:bg-red-700 transition flex items-center gap-2 ${deleteLoading ? 'opacity-70 cursor-not-allowed' : ''}`}
                                    onClick={handleConfirmDelete}
                                    disabled={deleteLoading}
                                >
                                    {deleteLoading && (
                                        <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"></path>
                                        </svg>
                                    )}
                                    Yes, Delete
                                </button>
                            </div>
                        </div>
                    </div>
                    {/* Animations */}
                    <style>{`
                        @keyframes fadeIn {
                            from { opacity: 0; }
                            to { opacity: 1; }
                        }
                        @keyframes scaleIn {
                            from { transform: scale(0.9); opacity: 0; }
                            to { transform: scale(1); opacity: 1; }
                        }
                        .animate-fadeIn { animation: fadeIn 0.2s ease; }
                        .animate-scaleIn { animation: scaleIn 0.2s cubic-bezier(.4,2,.6,1); }
                    `}</style>
                </div>
            )}

            {/* Modal for Connections */}
            {connectionsModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60">
                    <div className="bg-white rounded-lg shadow-2xl max-w-md w-full p-6 relative">
                        <button
                            className="absolute top-2 right-2 text-gray-600 hover:text-red-500 text-2xl font-bold z-10"
                            onClick={closeConnectionsModal}
                            aria-label="Close"
                        >
                            &times;
                        </button>
                        <h2 className="text-xl font-bold mb-4 text-center">My Connections</h2>
                        <div className="max-h-72 overflow-y-auto">
                            {loading ? (
                                <div className="text-center text-gray-400">Loading...</div>
                            ) : myConnections.length === 0 ? (
                                <div className="text-center text-gray-400">No connections found.</div>
                            ) : (
                                <ul className="space-y-3">
                                    {myConnections.map((conn, idx) => (
                                        <li key={conn._id || idx} className="flex items-center gap-3 p-2 rounded hover:bg-purple-50">
                                            <img
                                                src={conn.profileUrl || `https://ui-avatars.com/api/?name=${conn.firstName || "U"}`}
                                                alt={conn.firstName}
                                                className="w-8 h-8 rounded-full object-cover border"
                                            />
                                            <span className="font-medium text-gray-800">{conn.firstName} {conn.secondName}</span>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* Modal for Post */}
            {modalOpen && selectedPost && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60">
                    <div className="bg-white rounded-lg shadow-2xl max-w-2xl w-full flex flex-col sm:flex-row relative">
                        {/* Close Button */}
                        <button
                            className="absolute top-2 right-2 text-gray-600 hover:text-red-500 text-2xl font-bold z-10"
                            onClick={closeModal}
                            aria-label="Close"
                        >
                            &times;
                        </button>
                        {/* Image */}
                        <div className="flex-1 flex items-center justify-center bg-black rounded-t-lg sm:rounded-l-lg sm:rounded-tr-none">
                            <img
                                src={selectedPost.url}
                                alt={selectedPost.caption || "Post"}
                                className="object-contain max-h-[70vh] w-full rounded-t-lg sm:rounded-l-lg sm:rounded-tr-none"
                            />
                        </div>
                        {/* Details */}
                        <div className="w-full sm:w-80 flex flex-col p-4 gap-4">
                            <div className="flex items-center gap-3">
                                <img
                                    src={selector?.profileUrl || `https://ui-avatars.com/api/?name=${selector?.firstName || "U"}`}
                                    alt="Profile"
                                    className="w-10 h-10 rounded-full object-cover border"
                                />
                                <span className="font-semibold text-gray-800">{selector?.firstName} {selector?.secondName}</span>
                            </div>
                            <div className="text-gray-700 text-sm">
                                {selectedPost.caption}
                            </div>
                            <div className="flex gap-6 mt-2">
                                <span className="flex items-center gap-1 text-pink-600 font-semibold">
                                    <svg className="w-5 h-5 fill-current" viewBox="0 0 20 20"><path d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" /></svg>
                                    {selectedPost.likes?.length || 0} Likes
                                </span>
                                <span className="flex items-center gap-1 text-blue-600 font-semibold">
                                    <svg className="w-5 h-5 fill-current" viewBox="0 0 20 20"><path d="M18 10c0 3.866-3.582 7-8 7a8.96 8.96 0 01-4.688-1.313L2 17l1.313-4.688A8.96 8.96 0 012 10c0-3.866 3.582-7 8-7s8 3.134 8 7z" /></svg>
                                    {selectedPost.comments?.length || 0} Comments
                                </span>
                            </div>
                            <div className="mt-4">
                                <div className="font-semibold text-gray-700 mb-1">Comments</div>
                                <div className="max-h-40 overflow-y-auto space-y-2">
                                    {selectedPost.comments && selectedPost.comments.length > 0 ? (
                                        selectedPost.comments.map((comment, idx) => (
                                            <div key={idx} className="text-sm text-gray-800 bg-gray-100 rounded px-2 py-1">
                                                {comment}
                                            </div>
                                        ))
                                    ) : (
                                        <div className="text-gray-400 italic text-sm">No comments yet.</div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default MyFullProfile;