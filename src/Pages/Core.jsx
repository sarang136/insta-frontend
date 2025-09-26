import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { setDiscover } from "../redux/discoverSlice";

const Core = () => {
  const dispatch = useDispatch();
  const discoverState = useSelector((s) => s.discover);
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
      dispatch(setDiscover(feedData.data));
    } catch (error) {
      console.error("Error fetching feed:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (discoverState.loaded && discoverState.items) {
      setAllData(discoverState.items);
      setLoading(false);
      return;
    }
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
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-4">
            Discover New Profiles
          </h1>
          <p className="text-gray-600 text-lg">Connect with amazing developers around the world</p>
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="w-16 h-16 border-4 border-indigo-400 border-t-transparent rounded-full animate-spin mb-6"></div>
            <p className="text-xl text-indigo-600 font-medium animate-pulse">
              Loading profiles...
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {allData?.data?.map((profile) => (
              <div
                key={profile._id}
                className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-lg hover:shadow-2xl p-6 flex flex-col items-center transition-all duration-300 hover:scale-105 border border-white/20 group"
              >
                <div
                  className="relative w-32 h-32 rounded-full overflow-hidden border-4 border-indigo-100 shadow-lg cursor-pointer group-hover:border-indigo-300 transition-all duration-300"
                  onClick={() =>
                    navigate("/view-profile", { state: { profile } })
                  }
                >
                  <img
                    src={profile.profileImage}
                    alt={`${profile.firstName} ${profile.secondName}`}
                    className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4">
                    <span className="text-white text-sm font-semibold bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full">
                      View Profile
                    </span>
                  </div>
                </div>

                <h2 className="text-xl font-bold text-gray-800 mt-6 text-center group-hover:text-indigo-600 transition-colors">
                  {profile?.firstName} {profile?.secondName}
                </h2>

                <p className="text-gray-500 text-center text-sm mt-3 line-clamp-3 leading-relaxed">
                  {profile?.about?.trim()
                    ? profile.about
                    : "No bio available."}
                </p>

                <div className="flex gap-3 mt-6 w-full justify-center">
                  <button
                    onClick={() => setModalData({ type: "interested", profile })}
                    className="px-6 py-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-full shadow-lg hover:from-green-600 hover:to-emerald-600 transition-all duration-200 text-sm font-semibold transform hover:scale-105"
                  >
                    Interested
                  </button>
                  <button
                    onClick={() => setModalData({ type: "ignored", profile })}
                    className="px-6 py-2 bg-gradient-to-r from-red-500 to-pink-500 text-white rounded-full shadow-lg hover:from-red-600 hover:to-pink-600 transition-all duration-200 text-sm font-semibold transform hover:scale-105"
                  >
                    Ignore
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {modalData && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
            <div className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl w-full max-w-md p-8 relative border border-white/20">
              <button
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 text-2xl font-bold transition-colors"
                onClick={() => setModalData(null)}
              >
                &times;
              </button>

              <div className="flex flex-col items-center">
                <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-indigo-200 mb-6 shadow-lg">
                  <img
                    src={modalData.profile?.profileImage}
                    alt={modalData.profile?.firstName}
                    className="object-cover w-full h-full"
                  />
                </div>

                <h3 className="text-xl font-bold text-gray-800 mb-3 text-center">
                  {modalData.type === "interested"
                    ? "Mark as Interested?"
                    : "Ignore this profile?"}
                </h3>

                <p className="text-gray-600 text-center mb-8 leading-relaxed">
                  {modalData.type === "interested" ? (
                    <>
                      Are you sure you want to show interest in{" "}
                      <span className="font-semibold text-indigo-600">
                        {modalData.profile?.firstName}{" "}
                        {modalData.profile?.secondName}
                      </span>
                      's profile?
                    </>
                  ) : (
                    <>
                      Are you sure you want to ignore{" "}
                      <span className="font-semibold text-red-600">
                        {modalData.profile?.firstName}{" "}
                        {modalData.profile?.secondName}
                      </span>
                      's profile?
                    </>
                  )}
                </p>

                <div className="flex gap-4 w-full">
                  <button
                    onClick={handleConfirm}
                    className={`flex-1 py-3 px-6 rounded-xl font-semibold text-white transition-all duration-200 transform hover:scale-105 ${
                      modalData.type === "interested"
                        ? "bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600"
                        : "bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600"
                    }`}
                  >
                    {modalData.type === "interested"
                      ? "Yes, Interested"
                      : "Yes, Ignore"}
                  </button>
                  <button
                    onClick={() => setModalData(null)}
                    className="flex-1 py-3 px-6 bg-gray-200 text-gray-700 rounded-xl font-semibold hover:bg-gray-300 transition-all duration-200 transform hover:scale-105"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default Core;
