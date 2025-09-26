import React from "react";
import { useLocation } from "react-router-dom";

const fallbackImg =
  "https://ui-avatars.com/api/?name=Unknown+User&background=random&size=380";

const ViewProfile = () => {
  const location = useLocation();
  const { profile = {} } = location.state || {};
  console.log(profile);

  const {
    firstName = "Unknown",
    secondName = "",
    gender = "Not specified",
    about = "No bio available.",
    skills = [],
    emailId = "Not provided",
    createdAt,
    education = "Not specified",
    hometown = "Not specified",
    liveIn = "Not specified",
    languagesKnown = [],
    workingIn = "Not specified",
    profileImage,
    posts = [],
  } = profile;

  const skillsArr = Array.isArray(skills)
    ? skills
    : typeof skills === "string" && skills.trim()
    ? skills.split(",").map((s) => s.trim())
    : [];
  const languagesArr = Array.isArray(languagesKnown)
    ? languagesKnown
    : typeof languagesKnown === "string" && languagesKnown.trim()
    ? languagesKnown.split(",").map((l) => l.trim())
    : [];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-cyan-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white/80 backdrop-blur-sm shadow-2xl rounded-3xl overflow-hidden border border-white/20">
          <div className="grid grid-cols-1 lg:grid-cols-3">
            <div className="lg:col-span-1 bg-gradient-to-br from-indigo-600 to-purple-700 p-8 text-white flex flex-col items-center justify-center">
              <img
                src={profileImage || fallbackImg}
                alt="Profile"
                className="w-32 h-32 rounded-full object-cover border-4 border-white shadow-xl mb-6"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = fallbackImg;
                }}
              />
              <h1 className="text-3xl font-bold text-center mb-2">
                {firstName} {secondName}
              </h1>
              <p className="text-indigo-200 text-lg mb-4">{gender}</p>
              {createdAt && (
                <p className="text-sm text-indigo-300 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                  Joined {new Date(createdAt).toLocaleDateString()}
                </p>
              )}
            </div>

            <div className="lg:col-span-2 p-8 space-y-8">
              <section>
                <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
                  <span className="w-2 h-8 bg-gradient-to-b from-indigo-500 to-purple-500 rounded-full mr-3"></span>
                  About
                </h2>
                <p className="text-gray-600 leading-relaxed text-lg">{about}</p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
                  <span className="w-2 h-8 bg-gradient-to-b from-indigo-500 to-purple-500 rounded-full mr-3"></span>
                  Skills
                </h2>
                <div className="flex flex-wrap gap-3">
                  {skillsArr.length > 0 ? (
                    skillsArr.map((skill, i) => (
                      <span
                        key={i}
                        className="px-4 py-2 bg-gradient-to-r from-indigo-500 to-purple-500 text-white text-sm font-semibold rounded-full shadow-md"
                      >
                        {skill}
                      </span>
                    ))
                  ) : (
                    <p className="text-gray-500 italic">No skills listed</p>
                  )}
                </div>
              </section>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <section>
                  <h2 className="text-xl font-bold text-gray-800 mb-3 flex items-center">
                    <span className="w-2 h-6 bg-gradient-to-b from-indigo-500 to-purple-500 rounded-full mr-2"></span>
                    Education
                  </h2>
                  <p className="text-gray-600">{education}</p>
                </section>

                <section>
                  <h2 className="text-xl font-bold text-gray-800 mb-3 flex items-center">
                    <span className="w-2 h-6 bg-gradient-to-b from-indigo-500 to-purple-500 rounded-full mr-2"></span>
                    Current Work
                  </h2>
                  <p className="text-gray-600">{workingIn}</p>
                </section>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <section>
                  <h2 className="text-xl font-bold text-gray-800 mb-3 flex items-center">
                    <span className="w-2 h-6 bg-gradient-to-b from-indigo-500 to-purple-500 rounded-full mr-2"></span>
                    Hometown
                  </h2>
                  <p className="text-gray-600">{hometown}</p>
                </section>

                <section>
                  <h2 className="text-xl font-bold text-gray-800 mb-3 flex items-center">
                    <span className="w-2 h-6 bg-gradient-to-b from-indigo-500 to-purple-500 rounded-full mr-2"></span>
                    Lives In
                  </h2>
                  <p className="text-gray-600">{liveIn}</p>
                </section>
              </div>

              <section>
                <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
                  <span className="w-2 h-8 bg-gradient-to-b from-indigo-500 to-purple-500 rounded-full mr-3"></span>
                  Languages
                </h2>
                <div className="flex flex-wrap gap-3">
                  {languagesArr.length > 0 ? (
                    languagesArr.map((lang, i) => (
                      <span
                        key={i}
                        className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-sm font-semibold rounded-full shadow-md"
                      >
                        {lang}
                      </span>
                    ))
                  ) : (
                    <p className="text-gray-500 italic">No languages listed</p>
                  )}
                </div>
              </section>

              <section>
                <h2 className="text-xl font-bold text-gray-800 mb-3 flex items-center">
                  <span className="w-2 h-6 bg-gradient-to-b from-indigo-500 to-purple-500 rounded-full mr-2"></span>
                  Contact
                </h2>
                <p className="text-gray-600 break-all bg-gray-50 p-3 rounded-xl">{emailId}</p>
              </section>
            </div>
          </div>
        </div>

        {Array.isArray(posts) && posts.length > 0 && (
          <div className="bg-white/80 backdrop-blur-sm shadow-2xl rounded-3xl mt-8 p-8 border border-white/20">
            <h2 className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-8 text-center">
              Posts
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {posts.map((post, idx) => (
                <div
                  key={post._id || idx}
                  className="bg-white/60 backdrop-blur-sm rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group hover:scale-105"
                >
                  <img
                    src={post.url}
                    alt={`Post ${idx + 1}`}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                    onError={e => {
                      e.target.onerror = null;
                      e.target.src =
                        "https://via.placeholder.com/400x300?text=Image+Not+Found";
                    }}
                  />
                  {post.caption && (
                    <div className="p-4">
                      <p className="text-gray-700 text-sm leading-relaxed">{post.caption}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ViewProfile;
