import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Core = () => {
  const [allData, setAllData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [modalData, setModalData] = useState(null); // { type: "interested" | "ignored", profile: {...} }
  const navigate = useNavigate();

  const Interested = "interested";
  const Ignored = "ignored";

  // Fetch feed
  const handleFeedFetch = async () => {
    try {
      const feedData = await axios.get("https://insta-backend-k0i9.onrender.com/feed", {
        withCredentials: true,
      });
      setAllData(feedData.data);
    } catch (error) {
      console.error("Error fetching feed:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    handleFeedFetch();
  }, []);

  // Confirm action from modal
  const handleConfirm = async () => {
    try {
      if (modalData.type === "interested") {
        await axios.post(
          `https://insta-backend-k0i9.onrender.com/request/${Interested}/${modalData.profile._id}`,
          {},
          { withCredentials: true }
        );
      } else if (modalData.type === "ignored") {
        await axios.post(
          `https://insta-backend-k0i9.onrender.com/request/${Ignored}/${modalData.profile._id}`,
          {},
          { withCredentials: true }
        );
      }
      handleFeedFetch();
      setModalData(null); // close modal
    } catch (err) {
      console.error(err);
    }
  };

  if (!loading && allData?.data?.length === 0) {
    return (
      <div className="text-gray-500 bg-white h-screen flex justify-center items-center text-lg">
        No profiles found!
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex flex-col items-center py-12">
      <div className="flex w-9/12 justify-between">
        <h1 className="text-4xl font-extrabold text-gray-800 mb-12 tracking-tight drop-shadow-sm"
        >
          Discover New Profiles
        </h1>

       
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center mt-20">
          <div className="w-14 h-14 border-4 border-purple-400 border-t-transparent rounded-full animate-spin mb-4"></div>
          <p className="text-lg text-purple-600 font-medium animate-pulse">
            Loading profiles...
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 w-full max-w-6xl px-4">
          {allData?.data?.map((profile) => (
            <div
              key={profile._id}
              className="bg-white rounded-2xl shadow-md p-6 flex flex-col items-center transition hover:shadow-xl hover:scale-[1.02] duration-300"
            >
              {/* Profile image */}
              <div
                className="relative w-36 h-36 rounded-full overflow-hidden border-4 border-purple-100 shadow-md cursor-pointer group"
                onClick={() =>
                  navigate("/view-profile", { state: { profile } })
                }
              >
                <img
                  src={profile.profileUrl}
                  alt={`${profile.firstName} ${profile.secondName}`}
                  className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <span className="text-white text-sm font-medium">
                    View Profile
                  </span>
                </div>
              </div>

              {/* Profile Name */}
              <h2 className="text-xl font-semibold text-gray-800 mt-4 text-center">
                {profile?.firstName} {profile?.secondName}
              </h2>

              {/* About */}
              <p className="text-gray-500 text-center text-sm mt-2 line-clamp-2">
                {profile?.about?.trim()
                  ? profile.about
                  : "No bio available."}
              </p>

              {/* Buttons */}
              <div className="flex gap-3 mt-6 w-full justify-center">
                <button
                  onClick={() => setModalData({ type: "interested", profile })}
                  className="px-5 py-2 bg-green-500 text-white rounded-full shadow hover:bg-green-600 transition text-sm font-medium"
                >
                  Interested
                </button>
                <button
                  onClick={() => setModalData({ type: "ignored", profile })}
                  className="px-5 py-2 bg-red-500 text-white rounded-full shadow hover:bg-red-600 transition text-sm font-medium"
                >
                  Ignore
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Shared Modal */}
      {modalData && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40 backdrop-blur-sm">
          <div className="bg-white rounded-xl shadow-lg w-full max-w-md p-8 relative animate-scaleIn">
            {/* Close */}
            <button
              className="absolute top-3 right-4 text-gray-400 hover:text-gray-700 text-2xl font-bold"
              onClick={() => setModalData(null)}
            >
              &times;
            </button>

            <div className="flex flex-col items-center">
              <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-purple-200 mb-4 shadow-md">
                <img
                  src={modalData.profile?.profileUrl}
                  alt={modalData.profile?.firstName}
                  className="object-cover w-full h-full"
                />
              </div>

              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                {modalData.type === "interested"
                  ? "Mark as Interested?"
                  : "Ignore this profile?"}
              </h3>

              <p className="text-gray-600 text-sm text-center mb-6">
                {modalData.type === "interested" ? (
                  <>
                    Are you sure you want to show interest in{" "}
                    <span className="font-semibold text-blue-600">
                      {modalData.profile?.firstName}{" "}
                      {modalData.profile?.secondName}
                    </span>
                    ’s profile?
                  </>
                ) : (
                  <>
                    Are you sure you want to ignore{" "}
                    <span className="font-semibold text-red-600">
                      {modalData.profile?.firstName}{" "}
                      {modalData.profile?.secondName}
                    </span>
                    ’s profile?
                  </>
                )}
              </p>

              <div className="flex gap-3">
                <button
                  onClick={handleConfirm}
                  className={`px-5 py-2 rounded-lg shadow text-sm font-medium text-white transition
                  ${modalData.type === "interested"
                      ? "bg-green-500 hover:bg-green-600"
                      : "bg-red-500 hover:bg-red-600"
                    }`}
                >
                  {modalData.type === "interested"
                    ? "Yes, Interested"
                    : "Yes, Ignore"}
                </button>
                <button
                  onClick={() => setModalData(null)}
                  className="px-5 py-2 bg-gray-200 text-gray-700 rounded-lg shadow hover:bg-gray-300 transition text-sm font-medium"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Animations */}
      <style>
        {`
          @keyframes scaleIn {
            0% { opacity: 0; transform: scale(0.9);}
            100% { opacity: 1; transform: scale(1);}
          }
          .animate-scaleIn {
            animation: scaleIn 0.3s ease-out forwards;
          }
        `}
      </style>
    </div>
  );
};

export default Core;
