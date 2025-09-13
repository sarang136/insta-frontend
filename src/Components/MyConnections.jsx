import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom';

const MyConnections = () => {
    const [myConnections, setMyConnections] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();
    const [searchText, setSearchText] = useState();
    const [filteredUsers, setFilteredUsers] = useState();

    const selector = useSelector((store) => store.userReducer);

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

    console.log(myConnections)

    const handleSearch = () => {
        const filteredConnections =  myConnections.filter((fil) => fil?.firstName.includes(searchText));
        setFilteredUsers(filteredConnections);
    }


    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 py-10 px-4">
            <h1 className="text-4xl font-extrabold text-center mb-10 text-gray-800 tracking-tight drop-shadow">
                My Connections
            </h1>
            <div className="flex justify-center items-center mb-8 gap-2">
                <input
                    type="text"
                    placeholder="Search your connections..."
                    value={searchText || ""}
                    onChange={(e) => setSearchText(e.target.value)}
                    className="w-72 px-4 text-black py-2 rounded-l-lg border border-purple-200 focus:outline-none focus:ring-2 focus:ring-purple-400 bg-white shadow"
                />
                <button
                    onClick={handleSearch}
                    className="px-5 py-2 rounded-r-lg bg-purple-600 text-white font-semibold hover:bg-purple-700 transition"
                >
                    Search
                </button>
            </div>
            {loading ? (
                <div className="flex flex-col items-center py-12">
                    <div className="w-14 h-14 border-4 border-purple-400 border-t-transparent rounded-full animate-spin mb-4"></div>
                    <p className="text-gray-600 font-medium">Loading your connections...</p>
                </div>
            ) : myConnections.length === 0 ? (
                <div className="text-center text-gray-500 text-lg mt-12">You have no connections yet.</div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 max-w-6xl mx-auto">
                    {
                      (filteredUsers?.length > 0 ? filteredUsers : myConnections)?.map((res, idx) => (
                        <div
                            key={res?._id || idx}
                            className="bg-white rounded-3xl shadow-lg p-8 flex flex-col items-center transition hover:shadow-2xl hover:scale-[1.03] duration-300 border border-purple-100"
                            onClick={() => navigate('/connections-profile', {state: {res}} )}
                        >
                            <div className="w-28 h-28 rounded-full overflow-hidden border-4 border-purple-200 shadow-lg mb-4">
                                <img
                                    src={res?.profileUrl || "https://ui-avatars.com/api/?name=" + (res?.firstName || "U")}
                                    alt={res?.firstName}
                                    className="object-cover w-full h-full"
                                />
                            </div>
                            <h2 className="text-2xl font-bold text-gray-800 text-center mb-1">
                                {res?.firstName} {res?.secondName}
                            </h2>
                            <p className="text-gray-500 text-center text-base mt-1 mb-2">{res?.about || "No bio available."}</p>
                            <div className="mt-5">
                                <span className="px-4 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-semibold">
                                    Connected since: {res?.createdAt ? new Date(res.createdAt).toLocaleDateString() : "N/A"}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default MyConnections