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
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-cyan-50 flex items-center justify-center p-4">
      {loading ? (
        <div className="flex flex-col items-center justify-center py-20">
          <div className="w-16 h-16 border-4 border-indigo-400 border-t-transparent rounded-full animate-spin mb-6"></div>
          <p className="text-xl text-indigo-600 font-semibold animate-pulse">Loading your profile...</p>
        </div>
      ) : myData ? (
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl p-8 max-w-lg w-full border border-white/20">
          <div className="text-center">
            <div className="w-32 h-32 rounded-full overflow-hidden shadow-xl mb-6 border-4 border-indigo-200 mx-auto">
              <img
                src={myData.profileImage}
                alt={`${myData.firstName} profile`}
                className="object-cover w-full h-full"
              />
            </div>
            
            <h2 className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-2">
              {myData.firstName}
            </h2>
            
            <p className="text-gray-600 text-center mb-6 leading-relaxed">
              {myData.about || "No bio available"}
            </p>
            
            <div className="flex flex-wrap gap-2 justify-center mb-6">
              <span className="px-4 py-2 bg-indigo-100 text-indigo-700 rounded-full text-sm font-semibold">
                {myData.gender}
              </span>
              <span className="px-4 py-2 bg-purple-100 text-purple-700 rounded-full text-sm font-semibold">
                {myData.emailId}
              </span>
            </div>
            
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Skills</h3>
              <div className="flex flex-wrap gap-2 justify-center">
                {myData.skills && myData.skills.length > 0 ? (
                  myData.skills.map((skill, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-full text-sm font-semibold shadow-md"
                    >
                      {skill}
                    </span>
                  ))
                ) : (
                  <span className="text-gray-400 italic">No skills added yet</span>
                )}
              </div>
            </div>
            
            <div className="text-sm text-gray-500 border-t border-gray-200 pt-4">
              Joined: {new Date(myData.createdAt).toLocaleDateString()}
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-red-50 border border-red-200 rounded-xl p-6 text-center">
          <div className="text-red-600 font-semibold text-lg">Failed to load profile</div>
          <p className="text-red-500 text-sm mt-2">Please try refreshing the page</p>
        </div>
      )}
    </div>
  );
}

export default MyProfile
