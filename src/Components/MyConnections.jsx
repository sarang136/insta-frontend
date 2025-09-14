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
        <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-cyan-50 py-8 px-4">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-12">
                    <h1 className="text-5xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-4">
                        My Connections
                    </h1>
                    <p className="text-gray-600 text-lg">Your developer network</p>
                </div>

                <div className="flex justify-center items-center mb-8">
                    <div className="relative w-full max-w-md">
                        <input
                            type="text"
                            placeholder="Search your connections..."
                            value={searchText || ""}
                            onChange={(e) => setSearchText(e.target.value)}
                            className="w-full px-6 py-3 pr-12 text-gray-800 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent bg-white/80 backdrop-blur-sm shadow-lg"
                        />
                        <button
                            onClick={handleSearch}
                            className="absolute right-2 top-1/2 transform -translate-y-1/2 px-4 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-lg hover:from-indigo-700 hover:to-purple-700 transition-all duration-200 transform hover:scale-105"
                        >
                            Search
                        </button>
                    </div>
                </div>

                {loading ? (
                    <div className="flex flex-col items-center py-20">
                        <div className="w-16 h-16 border-4 border-indigo-400 border-t-transparent rounded-full animate-spin mb-6"></div>
                        <p className="text-xl text-indigo-600 font-medium">Loading your connections...</p>
                    </div>
                ) : myConnections.length === 0 ? (
                    <div className="text-center py-20">
                        <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-12 border border-white/20 shadow-xl">
                            <div className="text-6xl mb-4">👥</div>
                            <h3 className="text-2xl font-bold text-gray-800 mb-2">No Connections Yet</h3>
                            <p className="text-gray-600">Start connecting with other developers to build your network!</p>
                        </div>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {(filteredUsers?.length > 0 ? filteredUsers : myConnections)?.map((res, idx) => (
                            <div
                                key={res?._id || idx}
                                className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-lg p-6 flex flex-col items-center transition-all duration-300 hover:shadow-2xl hover:scale-105 border border-white/20 group cursor-pointer"
                                onClick={() => navigate('/connections-profile', {state: {res}} )}
                            >
                                <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-indigo-200 shadow-lg mb-4 group-hover:border-indigo-400 transition-colors">
                                    <img
                                        src={res?.profileUrl || "https://ui-avatars.com/api/?name=" + (res?.firstName || "U")}
                                        alt={res?.firstName}
                                        className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-300"
                                    />
                                </div>
                                
                                <h2 className="text-xl font-bold text-gray-800 text-center mb-2 group-hover:text-indigo-600 transition-colors">
                                    {res?.firstName} {res?.secondName}
                                </h2>
                                
                                <p className="text-gray-500 text-center text-sm mb-4 line-clamp-2">
                                    {res?.about || "No bio available."}
                                </p>
                                
                                <div className="mt-auto">
                                    <span className="px-4 py-2 bg-gradient-to-r from-indigo-100 to-purple-100 text-indigo-700 rounded-full text-xs font-semibold">
                                        Connected since: {res?.createdAt ? new Date(res.createdAt).toLocaleDateString() : "N/A"}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default MyConnections