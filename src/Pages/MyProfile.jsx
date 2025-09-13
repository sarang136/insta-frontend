import axios from 'axios'
import React, { useEffect, useState } from 'react'

const fadeInCard = "transition-all duration-700 ease-in-out opacity-100 translate-y-0";
const fadeOutCard = "transition-all duration-700 ease-in-out opacity-0 -translate-y-10 pointer-events-none";

function MyProfile() {
    const [myData, setMyData] = useState(null);
    const [loading, setLoading] = useState(true);

    const fetchData = async () => {
        try {
            const response = await axios.get('https://insta-backend-k0i9.onrender.com/getmy-profile', { withCredentials: true });
            setMyData(response?.data);
        } catch (error) {
            setMyData(null);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 transition-colors duration-700 py-12">
            {loading ? (
                <div className="flex flex-col items-center justify-center mt-20">
                    <div className="w-16 h-16 border-4 border-purple-400 border-t-transparent rounded-full animate-spin mb-4"></div>
                    <p className="text-lg text-purple-600 font-semibold animate-pulse">Loading your profile...</p>
                </div>
            ) : myData ? (
                <div
                    className={`bg-white rounded-2xl shadow-2xl p-10 flex flex-col items-center gap-4 max-w-md w-full animate-fadeInUp ${fadeInCard}`}
                >
                    <div className="w-32 h-32 rounded-full overflow-hidden shadow-lg mb-4 border-4 border-purple-200 animate-profilePop">
                        <img
                            src={myData.profileUrl}
                            alt={`${myData.firstName} profile`}
                            className="object-cover w-full h-full"
                        />
                    </div>
                    <h2 className="text-3xl font-bold text-blue-700 animate-fadeInDown">{myData.firstName}</h2>
                    <p className="text-gray-600 italic text-center animate-fadeInUp">{myData.about}</p>
                    <div className="flex flex-row gap-2 items-center mt-2">
                        <span className="px-4 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-semibold animate-bounce">{myData.gender}</span>
                        <span className="px-4 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold animate-bounce">{myData.emailId}</span>
                    </div>
                    <div className="flex flex-wrap gap-2 mt-4 justify-center">
                        {myData.skills && myData.skills.length > 0 ? (
                            myData.skills.map((skill, i) => (
                                <span
                                    key={i}
                                    className="px-3 py-1 bg-gradient-to-r from-blue-400 to-purple-400 text-white rounded-full text-xs font-semibold shadow-md animate-skillPop"
                                    style={{ animationDelay: `${i * 80}ms` }}
                                >
                                    {skill}
                                </span>
                            ))
                        ) : (
                            <span className="text-gray-400 italic animate-fadeInUp">No skills added yet.</span>
                        )}
                    </div>
                    <div className="mt-6 text-xs text-gray-400 animate-fadeInUp">
                        Joined: {new Date(myData.createdAt).toLocaleDateString()}
                    </div>
                </div>
            ) : (
                <div className="text-red-500 font-semibold">Failed to load profile.</div>
            )}

            {/* Animations */}
            <style>
                {`
                @keyframes fadeInUp {
                    0% { opacity: 0; transform: translateY(40px);}
                    100% { opacity: 1; transform: translateY(0);}
                }
                .animate-fadeInUp {
                    animation: fadeInUp 0.8s cubic-bezier(0.23, 1, 0.32, 1) both;
                }
                @keyframes fadeInDown {
                    0% { opacity: 0; transform: translateY(-40px);}
                    100% { opacity: 1; transform: translateY(0);}
                }
                .animate-fadeInDown {
                    animation: fadeInDown 0.8s cubic-bezier(0.23, 1, 0.32, 1) both;
                }
                @keyframes profilePop {
                    0% { transform: scale(0.7);}
                    80% { transform: scale(1.1);}
                    100% { transform: scale(1);}
                }
                .animate-profilePop {
                    animation: profilePop 0.7s cubic-bezier(0.23, 1, 0.32, 1) both;
                }
                @keyframes skillPop {
                    0% { opacity: 0; transform: scale(0.5);}
                    100% { opacity: 1; transform: scale(1);}
                }
                .animate-skillPop {
                    animation: skillPop 0.5s cubic-bezier(0.23, 1, 0.32, 1) both;
                }
                @keyframes bounce {
                    0%, 100% { transform: translateY(0);}
                    50% { transform: translateY(-6px);}
                }
                .animate-bounce {
                    animation: bounce 1s infinite;
                }
                `}
            </style>
        </div>
    );
}

export default MyProfile
