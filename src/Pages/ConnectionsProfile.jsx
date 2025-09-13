import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const ConnectionsProfile = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const res = location?.state?.res;

  const [modalOpen, setModalOpen] = useState(false);
  const [selectedPost, setSelectedPost] = useState(null);

  if (!res) {
    navigate('/my-connections');
    return null;
  }

  const handlePostClick = (post) => {
    setSelectedPost(post);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setSelectedPost(null);
  };

  return (
    <div className="min-h-screen bg-gray-900 py-10 px-4 flex flex-col items-center text-white">
      {/* Profile Card */}
      <div className="max-w-2xl w-full bg-gray-800 rounded-3xl shadow-lg p-10 flex flex-col items-center border border-purple-500">
        <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-purple-400 shadow-lg mb-6">
          <img
            src={
              res.profileUrl ||
              'https://ui-avatars.com/api/?name=' + (res.firstName || 'U')
            }
            alt={res.firstName}
            className="object-cover w-full h-full"
          />
        </div>
        <h2 className="text-3xl font-bold text-center mb-2">
          {res.firstName} {res.secondName}
        </h2>
        <p className="text-gray-300 text-center text-lg mb-4">
          {res.about || 'No bio available.'}
        </p>
        <div className="flex flex-wrap gap-2 mt-2 mb-4 justify-center">
          {res.skills && res.skills.length > 0 ? (
            res.skills.map((skill, i) => (
              <span
                key={i}
                className="px-3 py-1 bg-purple-600 text-white rounded-full text-xs font-semibold shadow"
              >
                {skill}
              </span>
            ))
          ) : (
            <span className="text-gray-400 italic">No skills</span>
          )}
        </div>
        <div className="w-full mt-4 text-sm text-gray-300 space-y-2">
          <div className="flex justify-between">
            <span className="font-semibold">Email:</span>
            <span>{res.emailId || 'N/A'}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-semibold">Education:</span>
            <span>{res.education || 'N/A'}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-semibold">Lives in:</span>
            <span>{res.liveIn || 'N/A'}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-semibold">Hometown:</span>
            <span>{res.hometown || 'N/A'}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-semibold">Languages:</span>
            <span>
              {res.languagesKnown && res.languagesKnown.length > 0
                ? res.languagesKnown.join(', ')
                : 'N/A'}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="font-semibold">Gender:</span>
            <span>{res.gender || 'N/A'}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-semibold">Connected since:</span>
            <span>
              {res.createdAt
                ? new Date(res.createdAt).toLocaleDateString()
                : 'N/A'}
            </span>
          </div>
        </div>
        <button
          className="mt-8 px-6 py-2 bg-purple-500 hover:bg-purple-600 text-white rounded-full font-semibold shadow transition"
          onClick={() => navigate('/my-connections')}
        >
          Back to My Connections
        </button>
      </div>

      {/* Divider */}
      <div className="border-b border-gray-700 my-6 w-full max-w-2xl"></div>

      {/* Posts Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 max-w-2xl w-full">
        {res?.posts && res.posts.length > 0 ? (
          res.posts.map((post, idx) => (
            <div
              key={idx}
              className="relative group aspect-square bg-gray-700 rounded-lg overflow-hidden shadow hover:shadow-lg transition cursor-pointer"
              onClick={() => handlePostClick(post)}
            >
              <img
                src={post.url}
                alt={post.caption || 'Post'}
                className="object-cover w-full h-full transition-transform duration-200 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 flex flex-col justify-center items-center opacity-0 group-hover:opacity-100 transition">
                <div className="flex gap-4 text-white font-semibold text-sm">
                  <span className="flex items-center gap-1">
                    ❤️ {post.likes.length}
                  </span>
                  <span className="flex items-center gap-1">
                    💬 {post.comments.length}
                  </span>
                </div>
                {post.caption && (
                  <div className="mt-2 text-xs text-center px-2 text-white truncate w-full">
                    {post.caption}
                  </div>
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

      {/* Post Modal */}
      {modalOpen && selectedPost && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60">
          <div className="bg-white text-gray-800 rounded-lg shadow-2xl max-w-2xl w-full flex flex-col sm:flex-row relative">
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
                alt={selectedPost.caption || 'Post'}
                className="object-contain max-h-[70vh] w-full rounded-t-lg sm:rounded-l-lg sm:rounded-tr-none"
              />
            </div>
            {/* Details */}
            <div className="w-full sm:w-80 flex flex-col p-4 gap-4">
              <div className="flex items-center gap-3">
                <img
                  src={
                    res.profileUrl ||
                    'https://ui-avatars.com/api/?name=' + (res.firstName || 'U')
                  }
                  alt={res.firstName}
                  className="w-10 h-10 rounded-full object-cover border"
                />
                <span className="font-semibold">
                  {res.firstName} {res.secondName}
                </span>
              </div>
              <div className="text-gray-700 text-sm">
                {selectedPost.caption}
              </div>
              <div className="flex gap-6 mt-2">
                <span className="flex items-center gap-1 text-pink-600 font-semibold">
                  ❤️ {selectedPost.likes?.length || 0} Likes
                </span>
                <span className="flex items-center gap-1 text-blue-600 font-semibold">
                  💬 {selectedPost.comments?.length || 0} Comments
                </span>
              </div>
              <div className="mt-4">
                <div className="font-semibold text-gray-700 mb-1">Comments</div>
                <div className="max-h-40 overflow-y-auto space-y-2">
                  {selectedPost.comments && selectedPost.comments.length > 0 ? (
                    selectedPost.comments.map((comment, idx) => (
                      <div
                        key={idx}
                        className="text-sm text-gray-800 bg-gray-100 rounded px-2 py-1"
                      >
                        {comment}
                      </div>
                    ))
                  ) : (
                    <div className="text-gray-400 italic text-sm">
                      No comments yet.
                    </div>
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

export default ConnectionsProfile;
