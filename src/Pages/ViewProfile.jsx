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
    profileUrl,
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
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center py-12 px-4">
      <div className="bg-white shadow-xl rounded-2xl overflow-hidden max-w-5xl w-full grid grid-cols-1 md:grid-cols-3">
        {/* Left: Profile image */}
        <div className="flex flex-col items-center justify-center bg-gradient-to-b from-blue-600 to-indigo-700 p-8 text-white">
          <img
            src={profileUrl || fallbackImg}
            alt="Profile"
            className="w-40 h-40 rounded-full object-cover border-4 border-white shadow-md"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = fallbackImg;
            }}
          />
          <h1 className="mt-4 text-2xl font-bold">
            {firstName} {secondName}
          </h1>
          <p className="text-indigo-200">{gender}</p>
          {createdAt && (
            <p className="mt-2 text-sm text-indigo-300">
              Joined {new Date(createdAt).toLocaleDateString()}
            </p>
          )}
        </div>

        {/* Right: Profile details */}
        <div className="md:col-span-2 p-8 space-y-6">
          {/* About */}
          <section>
            <h2 className="text-lg font-semibold text-gray-800">About</h2>
            <p className="text-gray-600 mt-2">{about}</p>
          </section>

          {/* Skills */}
          <section>
            <h2 className="text-lg font-semibold text-gray-800">Skills</h2>
            <div className="flex flex-wrap gap-2 mt-2">
              {skillsArr.length > 0 ? (
                skillsArr.map((skill, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 bg-blue-100 text-blue-700 text-sm font-medium rounded-full"
                  >
                    {skill}
                  </span>
                ))
              ) : (
                <p className="text-gray-500">No skills listed.</p>
              )}
            </div>
          </section>

          {/* Education */}
          <section>
            <h2 className="text-lg font-semibold text-gray-800">Education</h2>
            <p className="text-gray-600 mt-1">{education}</p>
          </section>

          {/* Location */}
          <section className="grid grid-cols-2 gap-4">
            <div>
              <h2 className="text-lg font-semibold text-gray-800">Hometown</h2>
              <p className="text-gray-600 mt-1">{hometown}</p>
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-800">Lives In</h2>
              <p className="text-gray-600 mt-1">{liveIn}</p>
            </div>
          </section>

          {/* Languages */}
          <section>
            <h2 className="text-lg font-semibold text-gray-800">
              Languages Known
            </h2>
            <div className="flex flex-wrap gap-2 mt-2">
              {languagesArr.length > 0 ? (
                languagesArr.map((lang, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 bg-indigo-100 text-indigo-700 text-sm font-medium rounded-full"
                  >
                    {lang}
                  </span>
                ))
              ) : (
                <p className="text-gray-500">No languages listed.</p>
              )}
            </div>
          </section>

          {/* Work */}
          <section>
            <h2 className="text-lg font-semibold text-gray-800">
              Currently Working In
            </h2>
            <p className="text-gray-600 mt-1">{workingIn}</p>
          </section>

          {/* Email */}
          <section>
            <h2 className="text-lg font-semibold text-gray-800">Email</h2>
            <p className="text-gray-600 break-all mt-1">{emailId}</p>
          </section>
        </div>
      </div>

      {/* User Posts Grid */}
      {Array.isArray(posts) && posts.length > 0 && (
        <div className="bg-white shadow-lg rounded-2xl mt-10 max-w-5xl w-full px-6 py-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Posts</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {posts.map((post, idx) => (
              <div
                key={post._id || idx}
                className="bg-gray-50 rounded-xl shadow hover:shadow-md transition overflow-hidden flex flex-col items-center"
              >
                <img
                  src={post.url}
                  alt={`Post ${idx + 1}`}
                  className="w-full h-56 object-cover"
                  onError={e => {
                    e.target.onerror = null;
                    e.target.src =
                      "https://via.placeholder.com/400x300?text=Image+Not+Found";
                  }}
                />
                {post.caption && (
                  <div className="p-3 w-full">
                    <p className="text-gray-700 text-sm">{post.caption}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ViewProfile;
