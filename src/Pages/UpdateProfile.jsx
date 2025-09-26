import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const UpdateProfile = () => {
  const [profileImage, setprofileImage] = useState("");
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
      setprofileImage(response?.data?.profileImage || "");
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
          profileImage,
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
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-cyan-50 flex items-center justify-center p-4">
      <div className="bg-white/80 backdrop-blur-sm shadow-2xl rounded-3xl p-8 w-full max-w-2xl border border-white/20">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-2">
            Update Your Profile
          </h2>
          <p className="text-gray-600">Keep your information up to date</p>
        </div>

        {loading ? (
          <div className="flex flex-col items-center py-12">
            <div className="w-16 h-16 border-4 border-indigo-400 border-t-transparent rounded-full animate-spin mb-6"></div>
            <p className="text-xl text-indigo-600 font-medium">Loading your profile...</p>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <InputField
                label="Profile Picture URL"
                type="url"
                value={profileImage}
                onChange={setprofileImage}
                placeholder="https://example.com/your-photo.jpg"
              />

              <InputField
                label="Age"
                type="number"
                value={age}
                onChange={setAge}
                placeholder="Enter your age"
              />
            </div>

            <InputField
              label="Skills"
              type="text"
              value={skills.join(", ")}
              onChange={(val) => setSkills(val.split(",").map((s) => s.trim()))}
              placeholder="e.g. JavaScript, React, Node.js"
              helper="Separate skills with commas"
            />

            <TextAreaField
              label="About"
              value={about}
              onChange={setAbout}
              placeholder="Write something about yourself..."
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <InputField
                label="Live In"
                type="text"
                value={liveIn}
                onChange={setLiveIn}
                placeholder="Enter your current city"
              />

              <InputField
                label="Hometown"
                type="text"
                value={hometown}
                onChange={setHometown}
                placeholder="Enter your hometown"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <InputField
                label="Education"
                type="text"
                value={education}
                onChange={setEducation}
                placeholder="Enter your education details"
              />

              <InputField
                label="Working In"
                type="text"
                value={workingIn}
                onChange={setWorkingIn}
                placeholder="Enter your workplace/organization"
              />
            </div>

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

            <button
              onClick={updateProfile}
              disabled={updating}
              className={`w-full py-4 text-white font-semibold rounded-xl shadow-lg transition-all duration-200 transform hover:scale-105 ${
                updating
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700"
              }`}
            >
              {updating ? (
                <div className="flex items-center justify-center">
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                  Updating...
                </div>
              ) : (
                "Update Profile"
              )}
            </button>

            {success && (
              <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-xl text-center text-green-700 font-medium">
                {success}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

const InputField = ({ label, type, value, onChange, placeholder, helper }) => (
  <div>
    <label className="block text-sm font-medium text-gray-700 mb-2">
      {label}
    </label>
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
    />
    {helper && <p className="text-xs text-gray-500 mt-1">{helper}</p>}
  </div>
);

const TextAreaField = ({ label, value, onChange, placeholder }) => (
  <div>
    <label className="block text-sm font-medium text-gray-700 mb-2">
      {label}
    </label>
    <textarea
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 resize-none h-24"
    />
  </div>
);

export default UpdateProfile;
