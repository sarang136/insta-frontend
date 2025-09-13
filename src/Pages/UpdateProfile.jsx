import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const UpdateProfile = () => {
  const [profileUrl, setProfileUrl] = useState("");
  const [age, setAge] = useState("");
  const [skills, setSkills] = useState([]);
  const [about, setAbout] = useState("");
  const [liveIn, setLiveIn] = useState("");
  const [education, setEducation] = useState("");
  const [hometown, setHometown] = useState("");
  const [languagesKnown, setLanguagesKnown] = useState([]);
  const [workingIn, setWorkingIn] = useState("");

  const [myData, setMyData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [success, setSuccess] = useState(null);
  const navigate = useNavigate();

  // Fetch existing profile
  const fetchData = async () => {
    try {
      const response = await axios.get("https://insta-backend-k0i9.onrender.com/getmy-profile", {
        withCredentials: true,
      });
      setMyData(response?.data);
      setProfileUrl(response?.data?.profileUrl || "");
      setAge(response?.data?.age || "");
      setSkills(response?.data?.skills || []);
      setAbout(response?.data?.about || "");
      setLiveIn(response?.data?.liveIn || "");
      setEducation(response?.data?.education || "");
      setHometown(response?.data?.hometown || "");
      setLanguagesKnown(response?.data?.languagesKnown || []);
      setWorkingIn(response?.data?.workingIn || "");
    } catch (error) {
      setMyData(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Update profile
  const updateProfile = async () => {
    if (!myData?._id) return;
    setUpdating(true);
    try {
      await axios.patch(
        `https://insta-backend-k0i9.onrender.com/updatemy-profile/${myData._id}`,
        {
          profileUrl,
          age,
          skills,
          about,
          liveIn,
          education,
          hometown,
          languagesKnown,
          workingIn,
        },
        { withCredentials: true }
      );
      setSuccess("Profile updated successfully ✅");
      setTimeout(() => setSuccess(null), 3000);
      navigate('/core')

    } catch (error) {
      setSuccess("Failed to update profile ❌");
    } finally {
      setUpdating(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 py-12 px-6">
      <div className="bg-white shadow-2xl rounded-2xl p-8 w-full max-w-lg animate-fadeIn">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
          Update Your Profile
        </h2>

        {loading ? (
          <div className="flex flex-col items-center py-12">
            <div className="w-14 h-14 border-4 border-purple-400 border-t-transparent rounded-full animate-spin mb-4"></div>
            <p className="text-gray-600 font-medium">Loading your profile...</p>
          </div>
        ) : (
          <>
            {/* Profile URL */}
            <InputField
              label="Profile Picture URL"
              type="text"
              value={profileUrl}
              onChange={setProfileUrl}
              placeholder="Enter profile image URL"
            />

            {/* Age */}
            <InputField
              label="Age"
              type="number"
              value={age}
              onChange={setAge}
              placeholder="Enter your age"
            />

            {/* Skills */}
            <InputField
              label="Skills"
              type="text"
              value={skills.join(", ")}
              onChange={(val) => setSkills(val.split(",").map((s) => s.trim()))}
              placeholder="e.g. JavaScript, React, Node.js"
              helper="Separate skills with commas"
            />

            {/* About */}
            <TextAreaField
              label="About"
              value={about}
              onChange={setAbout}
              placeholder="Write something about yourself..."
            />

            {/* Live In */}
            <InputField
              label="Live In"
              type="text"
              value={liveIn}
              onChange={setLiveIn}
              placeholder="Enter your current city"
            />

            {/* Education */}
            <InputField
              label="Education"
              type="text"
              value={education}
              onChange={setEducation}
              placeholder="Enter your education details"
            />

            {/* Hometown */}
            <InputField
              label="Hometown"
              type="text"
              value={hometown}
              onChange={setHometown}
              placeholder="Enter your hometown"
            />

            {/* Languages Known */}
            <InputField
              label="Languages Known"
              type="text"
              value={languagesKnown.join(", ")}
              onChange={(val) =>
                setLanguagesKnown(val.split(",").map((l) => l.trim()))
              }
              placeholder="e.g. English, Hindi, Spanish"
              helper="Separate languages with commas"
            />

            {/* Working In */}
            <InputField
              label="Working In"
              type="text"
              value={workingIn}
              onChange={setWorkingIn}
              placeholder="Enter your workplace/organization"
            />

            {/* Submit Button */}
            <button
              onClick={updateProfile}
              disabled={updating}
              className={`w-full py-3 text-white font-semibold rounded-lg shadow-md transition 
                ${
                  updating
                    ? "bg-purple-300 cursor-not-allowed"
                    : "bg-purple-500 hover:bg-purple-600"
                }`}
            >
              {updating ? "Updating..." : "Update Profile"}
            </button>

            {/* Success / Error Message */}
            {success && (
              <div className="mt-4 text-center text-sm font-medium text-green-600 animate-fadeIn">
                {success}
              </div>
            )}
          </>
        )}
      </div>

      {/* Animations */}
      <style>
        {`
          @keyframes fadeIn {
            0% { opacity: 0; transform: translateY(20px); }
            100% { opacity: 1; transform: translateY(0); }
          }
          .animate-fadeIn {
            animation: fadeIn 0.6s ease-out forwards;
          }
        `}
      </style>
    </div>
  );
};

// 🔹 Reusable Input Component
const InputField = ({ label, type, value, onChange, placeholder, helper }) => (
  <div className="mb-4">
    <label className="block text-sm font-semibold text-gray-700 mb-2">
      {label}
    </label>
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full px-4 py-2 border rounded-lg shadow-sm focus:ring-2 focus:ring-purple-400 outline-none"
    />
    {helper && <p className="text-xs text-gray-500 mt-1">{helper}</p>}
  </div>
);

// 🔹 Reusable Textarea Component
const TextAreaField = ({ label, value, onChange, placeholder }) => (
  <div className="mb-6">
    <label className="block text-sm font-semibold text-gray-700 mb-2">
      {label}
    </label>
    <textarea
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full px-4 py-2 border rounded-lg shadow-sm focus:ring-2 focus:ring-purple-400 outline-none resize-none h-24"
    />
  </div>
);

export default UpdateProfile;
