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
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 py-10 px-4">
            <h1 className="text-4xl font-extrabold text-center mb-10 text-gray-800 tracking-tight drop-shadow">New Connections</h1>
            {loading ? (
                <div className="flex flex-col items-center py-12">
                    <div className="w-14 h-14 border-4 border-purple-400 border-t-transparent rounded-full animate-spin mb-4"></div>
                    <p className="text-gray-600 font-medium">Loading new connections...</p>
                </div>
            ) : connections.length === 0 ? (
                <div className="text-center text-gray-500 text-lg mt-12">No new connections found.</div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 max-w-6xl mx-auto">
                    {connections.map((conn) => {
                        const user = conn.fromUserId;
                        return (
                            <div
                                key={conn._id}
                                className="bg-white rounded-3xl shadow-lg p-8 flex flex-col items-center transition hover:shadow-2xl hover:scale-[1.03] duration-300 border border-purple-100"
                            >
                                <div className="w-28 h-28 rounded-full overflow-hidden border-4 border-purple-200 shadow-lg mb-4">
                                    <img
                                        src={user?.profileUrl || "https://ui-avatars.com/api/?name=" + (user?.firstName || "U")}
                                        alt={user?.firstName}
                                        className="object-cover w-full h-full"
                                    />
                                </div>
                                <h2 className="text-2xl font-bold text-gray-800 text-center mb-1">
                                    {user?.firstName} {user?.secondName}
                                </h2>
                                <p className="text-gray-500 text-center text-base mt-1 mb-2">{user?.about || "No bio available."}</p>
                                <div className="flex flex-wrap gap-2 mt-2 justify-center">
                                    {user?.skills && user.skills.length > 0 ? (
                                        user.skills.map((skill, i) => (
                                            <span
                                                key={i}
                                                className="px-3 py-1 bg-gradient-to-r from-blue-400 to-purple-400 text-white rounded-full text-xs font-semibold shadow"
                                            >
                                                {skill}
                                            </span>
                                        ))
                                    ) : (
                                        <span className="text-gray-400 italic">No skills</span>
                                    )}
                                </div>
                                <div className="mt-4 text-xs text-gray-600 w-full">
                                    <div className="flex justify-between mb-1">
                                        <span className="font-semibold">Education:</span>
                                        <span>{user?.education || "N/A"}</span>
                                    </div>
                                    <div className="flex justify-between mb-1">
                                        <span className="font-semibold">Lives in:</span>
                                        <span>{user?.liveIn || "N/A"}</span>
                                    </div>
                                    <div className="flex justify-between mb-1">
                                        <span className="font-semibold">Hometown:</span>
                                        <span>{user?.hometown || "N/A"}</span>
                                    </div>
                                    <div className="flex justify-between mb-1">
                                        <span className="font-semibold">Languages:</span>
                                        <span>
                                            {user?.languagesKnown && user.languagesKnown.length > 0
                                                ? user.languagesKnown.join(", ")
                                                : "N/A"}
                                        </span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="font-semibold">Gender:</span>
                                        <span>{user?.gender || "N/A"}</span>
                                    </div>
                                </div>
                                <div className="mt-5">
                                    <span className="px-4 py-1 bg-green-100 text-green-700 rounded-full text-xs font-semibold">
                                        {user?.firstName} is {conn.status} in you!
                                    </span>
                                </div>
                                <div className='flex gap-6 mt-6'>
                                    <button
                                        className='px-6 py-2 rounded-lg bg-green-500 text-white font-semibold shadow hover:bg-green-600 transition'
                                        onClick={() => openModal("accept", conn)}
                                    >
                                        Accept
                                    </button>
                                    <button
                                        className='px-6 py-2 rounded-lg bg-red-500 text-white font-semibold shadow hover:bg-red-600 transition'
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

            {/* Modal */}
            {modal.open && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
                    <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md flex flex-col items-center animate-fadeIn">
                        <h2 className="text-2xl font-bold text-gray-800 mb-4">
                            {modal.type === "accept"
                                ? "Do you want to accept this request?"
                                : "Do you want to reject this request?"}
                        </h2>
                        <div className="flex items-center gap-4 mb-6">
                            <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-purple-300 shadow">
                                <img
                                    src={modal.conn?.fromUserId?.profileUrl || "https://ui-avatars.com/api/?name=" + (modal.conn?.fromUserId?.firstName || "U")}
                                    alt={modal.conn?.fromUserId?.firstName}
                                    className="object-cover w-full h-full"
                                />
                            </div>
                            <div>
                                <div className="font-semibold text-lg text-blue-700">
                                    {modal.conn?.fromUserId?.firstName} {modal.conn?.fromUserId?.secondName}
                                </div>
                                <div className="text-xs text-gray-500">{modal.conn?.fromUserId?.emailId}</div>
                            </div>
                        </div>
                        <div className="flex gap-6 w-full justify-center">
                            <button
                                className={`px-6 py-2 rounded-lg font-semibold shadow transition ${
                                    modal.type === "accept"
                                        ? "bg-green-500 text-white hover:bg-green-600"
                                        : "bg-red-500 text-white hover:bg-red-600"
                                }`}
                                onClick={handleModalAction}
                            >
                                {modal.type === "accept" ? "Accept" : "Reject"}
                            </button>
                            <button
                                className="px-6 py-2 rounded-lg bg-gray-200 text-gray-700 font-semibold shadow hover:bg-gray-300 transition"
                                onClick={closeModal}
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                    <style>
                        {`
                        .animate-fadeIn {
                            animation: fadeInModal 0.25s;
                        }
                        @keyframes fadeInModal {
                            from { opacity: 0; transform: scale(0.95);}
                            to { opacity: 1; transform: scale(1);}
                        }
                        `}
                    </style>
                </div>
            )}
        </div>
    );
};

export default NewConnections