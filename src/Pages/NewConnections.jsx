import axios from 'axios'
import React, { useEffect, useState } from 'react'

const NewConnections = () => {
    const [connections, setConnections] = useState([]);
    const [loading, setLoading] = useState(true);
    const [modal, setModal] = useState({
        open: false,
        type: null, // "accept" or "reject"
        conn: null,
    });

    // Fetch function must be accessible for refresh
    const fetchNewConnections = async () => {
        try {
            const res = await axios.get('https://insta-backend-k0i9.onrender.com/request/get/all', { withCredentials: true });
            setConnections(res.data.allRequests);
        } catch (err) {
            setConnections([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchNewConnections();
    }, []);

    const Accepted = "accepted";
    const Rejected = "rejected";

    // Modal openers
    const openModal = (type, conn) => {
        setModal({
            open: true,
            type,
            conn,
        });
    };

    const closeModal = () => {
        setModal({
            open: false,
            type: null,
            conn: null,
        });
    };

    // Accept/Reject handlers
    const handleModalAction = async () => {
        if (!modal.conn) return;
        try {
            if (modal.type === "accept") {
                await axios.post(
                    `https://insta-backend-k0i9.onrender.com/request/review/${Accepted}/${modal.conn._id}`,
                    {},
                    { withCredentials: true }
                );
            } else if (modal.type === "reject") {
                await axios.post(
                    `https://insta-backend-k0i9.onrender.com/request/review/${Rejected}/${modal.conn._id}`,
                    {},
                    { withCredentials: true }
                );
            }
            closeModal();
            // Refresh the page after action
            window.location.reload();
        } catch (error) {
            console.log(error);
            closeModal();
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-cyan-50 py-8 px-4">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-12">
                    <h1 className="text-5xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-4">
                        New Connections
                    </h1>
                    <p className="text-gray-600 text-lg">Review connection requests from other developers</p>
                </div>

                {loading ? (
                    <div className="flex flex-col items-center py-20">
                        <div className="w-16 h-16 border-4 border-indigo-400 border-t-transparent rounded-full animate-spin mb-6"></div>
                        <p className="text-xl text-indigo-600 font-medium">Loading new connections...</p>
                    </div>
                ) : connections.length === 0 ? (
                    <div className="text-center py-20">
                        <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-12 border border-white/20 shadow-xl">
                            <div className="text-6xl mb-4">🔗</div>
                            <h3 className="text-2xl font-bold text-gray-800 mb-2">No New Connections</h3>
                            <p className="text-gray-600">You don't have any pending connection requests at the moment.</p>
                        </div>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {connections.map((conn) => {
                            const user = conn.fromUserId;
                            return (
                                <div
                                    key={conn._id}
                                    className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-lg p-6 flex flex-col items-center transition-all duration-300 hover:shadow-2xl hover:scale-105 border border-white/20 group"
                                >
                                    <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-indigo-200 shadow-lg mb-4 group-hover:border-indigo-400 transition-colors">
                                        <img
                                            src={user?.profileImage || "https://ui-avatars.com/api/?name=" + (user?.firstName || "U")}
                                            alt={user?.firstName}
                                            className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-300"
                                        />
                                    </div>
                                    
                                    <h2 className="text-xl font-bold text-gray-800 text-center mb-2 group-hover:text-indigo-600 transition-colors">
                                        {user?.firstName} {user?.secondName}
                                    </h2>
                                    
                                    <p className="text-gray-500 text-center text-sm mb-4 line-clamp-2">
                                        {user?.about || "No bio available."}
                                    </p>
                                    
                                    <div className="flex flex-wrap gap-2 mb-4 justify-center">
                                        {user?.skills && user.skills.length > 0 ? (
                                            user.skills.slice(0, 3).map((skill, i) => (
                                                <span
                                                    key={i}
                                                    className="px-3 py-1 bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-full text-xs font-semibold shadow-md"
                                                >
                                                    {skill}
                                                </span>
                                            ))
                                        ) : (
                                            <span className="text-gray-400 italic text-xs">No skills</span>
                                        )}
                                    </div>
                                    
                                    <div className="w-full space-y-2 mb-4 text-xs text-gray-600">
                                        <div className="flex justify-between">
                                            <span className="font-semibold">Education:</span>
                                            <span className="truncate ml-2">{user?.education || "N/A"}</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="font-semibold">Location:</span>
                                            <span className="truncate ml-2">{user?.liveIn || "N/A"}</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="font-semibold">Gender:</span>
                                            <span className="truncate ml-2">{user?.gender || "N/A"}</span>
                                        </div>
                                    </div>
                                    
                                    <div className="mb-4">
                                        <span className="px-4 py-2 bg-green-100 text-green-700 rounded-full text-xs font-semibold">
                                            {user?.firstName} is {conn.status} in you!
                                        </span>
                                    </div>
                                    
                                    <div className='flex gap-3 w-full'>
                                        <button
                                            className='flex-1 py-2 px-4 rounded-xl bg-gradient-to-r from-green-500 to-emerald-500 text-white font-semibold shadow-lg hover:from-green-600 hover:to-emerald-600 transition-all duration-200 transform hover:scale-105'
                                            onClick={() => openModal("accept", conn)}
                                        >
                                            Accept
                                        </button>
                                        <button
                                            className='flex-1 py-2 px-4 rounded-xl bg-gradient-to-r from-red-500 to-pink-500 text-white font-semibold shadow-lg hover:from-red-600 hover:to-pink-600 transition-all duration-200 transform hover:scale-105'
                                            onClick={() => openModal("reject", conn)}
                                        >
                                            Reject
                                        </button>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}

                {modal.open && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
                        <div className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl p-8 w-full max-w-md flex flex-col items-center border border-white/20">
                            <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
                                {modal.type === "accept"
                                    ? "Accept Connection Request?"
                                    : "Reject Connection Request?"}
                            </h2>
                            
                            <div className="flex items-center gap-4 mb-8">
                                <div className="w-16 h-16 rounded-full overflow-hidden border-4 border-indigo-200 shadow-lg">
                                    <img
                                        src={modal.conn?.fromUserId?.profileImage || "https://ui-avatars.com/api/?name=" + (modal.conn?.fromUserId?.firstName || "U")}
                                        alt={modal.conn?.fromUserId?.firstName}
                                        className="object-cover w-full h-full"
                                    />
                                </div>
                                <div>
                                    <div className="font-bold text-xl text-indigo-700">
                                        {modal.conn?.fromUserId?.firstName} {modal.conn?.fromUserId?.secondName}
                                    </div>
                                    <div className="text-sm text-gray-500">{modal.conn?.fromUserId?.emailId}</div>
                                </div>
                            </div>
                            
                            <p className="text-gray-600 text-center mb-8">
                                {modal.type === "accept" 
                                    ? "This will establish a connection between you and this developer."
                                    : "This will decline the connection request."}
                            </p>
                            
                            <div className="flex gap-4 w-full">
                                <button
                                    className={`flex-1 py-3 px-6 rounded-xl font-semibold text-white transition-all duration-200 transform hover:scale-105 ${
                                        modal.type === "accept"
                                            ? "bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600"
                                            : "bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600"
                                    }`}
                                    onClick={handleModalAction}
                                >
                                    {modal.type === "accept" ? "Accept" : "Reject"}
                                </button>
                                <button
                                    className="flex-1 py-3 px-6 rounded-xl bg-gray-200 text-gray-700 font-semibold hover:bg-gray-300 transition-all duration-200 transform hover:scale-105"
                                    onClick={closeModal}
                                >
                                    Cancel
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default NewConnections