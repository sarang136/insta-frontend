import axios from 'axios'
import React, { useState } from 'react'
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { getUser } from '../redux/userSlice';

const fadeIn = "transition-all duration-700 ease-in-out opacity-100 translate-y-0";
const fadeOut = "transition-all duration-700 ease-in-out opacity-0 -translate-y-10 pointer-events-none";

const Login = () => {


  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [register, setRegister] = useState(false);
  const [emailId, setEmailId] = useState("")
  const [password, setPassword] = useState("")
  const [login, setLogin] = useState(true);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [gender, setGender] = useState("");
  const [age, setAge] = useState("");
  const [loginSuccess, setLoginSuccess] = useState(false);
  const [registerSuccess, setRegisterSuccess] = useState(false);
  const [loginLoading, setLoginLoading] = useState(false);
  const [registerLoading, setRegisterLoading] = useState(false);
  const [error, setError] = useState("");
  const [liveIn, setLivesIn] = useState("");
  const [hometown, setHometown] = useState("");
  const [profileUrl, setProfileUrl] = useState("");
  const [skills, setSkills] = useState("");
  const [about, setAbout] = useState("");
  const [languagesKnown, setLanguagesKnown] = useState("");
  const [workingIn, setWorkingIn] = useState("");
  const [education, setEducation] = useState("");

  const handleLogin = async () => {
    setLoginLoading(true);
    setLoginSuccess(false);
    try {
      const getLogged = await axios.post("https://insta-backend-k0i9.onrender.com/login", {
        emailId,
        password
      }, { withCredentials: true })

      console.log(getLogged.data.token)
      setLoginSuccess(true);
      navigate('/timeline');
      const tokenInStorage = localStorage.setItem('token', getLogged.data.token)
      console.log(getLogged.data.data)
      dispatch(getUser(getLogged.data.data))


    } catch (error) {
      setLoginSuccess(false);
      console.log(error)
      setError(error.response.data)
    } finally {
      setLoginLoading(false);
    }
  }

  const handleRegister = async () => {
    setRegisterLoading(true);
    setRegisterSuccess(false);
    try {
      const getRegistered = await axios.post("https://insta-backend-k0i9.onrender.com/signup", {
        firstName,
        lastName,
        gender,
        age,
        emailId,
        password,
        skills,
        liveIn,
        hometown,
        profileUrl,
        about,
        workingIn,
        education,
        languagesKnown
      })
      if (getRegistered) {
        setRegisterSuccess(true);
        setRegister(false);
        setLogin(true);
      }
      console.log(getRegistered);
    } catch (error) {
      setRegisterSuccess(false);
      console.log(error)
    } finally {
      setRegisterLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 transition-colors duration-700 ">
      <div className="mb-8">
        {login && (
          <div className={`cursor-pointer text-blue-600 hover:underline text-lg font-medium ${login ? fadeIn : fadeOut}`}>
            <p onClick={() => { setRegister(true); setLogin(false); setLoginSuccess(false); }}>
              Don't have an account? <span className="font-bold text-purple-600">Sign Up</span>
            </p>
          </div>
        )}
        {register && (
          <div className={`cursor-pointer text-purple-600 hover:underline text-lg font-medium ${register ? fadeIn : fadeOut}`}>
            <p onClick={() => { setLogin(true); setRegister(false); setRegisterSuccess(false); }}>
              Already have an account? <span className="font-bold text-blue-600">Login</span>
            </p>
          </div>
        )}
      </div>
      <p className='text-red-600'>{error}</p>

      <div className="relative w-full max-w-2xl"> {/* Increased width for registration form */}
        {/* Login Form */}
        <div className={`absolute top-0 left-0 w-full ${login ? fadeIn : fadeOut} bg-white rounded-xl shadow-2xl p-10 flex flex-col gap-8`}>
          <h2 className="text-3xl font-bold text-center text-blue-700 mb-4 animate-fadeInDown">Login</h2>
          <div className="flex flex-col gap-4 animate-fadeIn">
            <label className="text-gray-700 font-semibold">Email</label>
            <input
              className="px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all"
              placeholder="Email"
              value={emailId}
              onChange={(e) => setEmailId(e.target.value)}
              autoComplete="username"
            />
          </div>
          <div className="flex flex-col gap-4 animate-fadeIn">
            <label className="text-gray-700 font-semibold">Password</label>
            <input
              className="px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all"
              placeholder="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
            />
          </div>
          <button
            onClick={handleLogin}
            disabled={loginLoading}
            className={`mt-4 py-2 px-6 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg shadow-lg font-semibold animate-bounce transition-transform duration-300
              ${loginLoading ? 'opacity-70 cursor-not-allowed' : 'hover:scale-105 hover:from-blue-600 hover:to-purple-600'}
            `}
          >
            {loginLoading
              ? "Logging in..."
              : loginSuccess
                ? "Login Successful!"
                : "Login"
            }
          </button>
        </div>






        {/* Register Form */}
        <div className={`absolute top-0 left-0 w-full ${register ? fadeIn : fadeOut} bg-white rounded-xl shadow-2xl p-10 flex flex-col gap-6`}>
          <h2 className="text-3xl font-bold text-center text-purple-700 mb-4 animate-fadeInDown">Register</h2>
          {/* Horizontal row for First Name and Second Name */}
          <div className="flex flex-row gap-6 animate-fadeIn">
            <div className="flex flex-col gap-3 w-1/2">
              <label className="text-gray-700 font-semibold">First Name</label>
              <input
                className="px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400 transition-all"
                placeholder="First Name"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                autoComplete="given-name"
              />
            </div>
            <div className="flex flex-col gap-3 w-1/2">
              <label className="text-gray-700 font-semibold">Second Name</label>
              <input
                className="px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400 transition-all"
                placeholder="Second Name"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                autoComplete="family-name"
              />
            </div>
          </div>
          {/* Horizontal row for Gender and Age */}
          <div className="flex flex-row gap-6 animate-fadeIn">
            <div className="flex flex-col gap-3 w-1/2">
              <label className="text-gray-700 font-semibold">Gender</label>
              <input
                className="px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400 transition-all"
                placeholder="Gender"
                value={gender}
                onChange={(e) => setGender(e.target.value)}
              />
            </div>
            <div className="flex flex-col gap-3 w-1/2">
              <label className="text-gray-700 font-semibold">Age</label>
              <input
                className="px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400 transition-all"
                placeholder="Age"
                value={age}
                type="number"
                min="0"
                onChange={(e) => setAge(e.target.value)}
              />
            </div>
          </div>
          {/* Horizontal row for Phone and Email */}
          <div className="flex flex-row gap-6 animate-fadeIn">
            <div className="flex flex-col gap-3 w-1/2">

            </div>
            <div className="flex flex-col gap-3 w-1/2">
              <label className="text-gray-700 font-semibold">Email Id</label>
              <input
                className="px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400 transition-all"
                placeholder="Email Id"
                value={emailId}
                type="text"
                onChange={(e) => setEmailId(e.target.value)}
              />
            </div>
          </div>
          {/* Password field (full width) */}
          <div className="flex flex-col gap-3 animate-fadeIn">
            <label className="text-gray-700 font-semibold">Password</label>
            <input
              className="px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400 transition-all"
              placeholder="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />


            <label className="text-gray-700 font-semibold">About</label>
            <input
              className="px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400 transition-all"
              placeholder="Something About You?"
              type="about"
              value={about}
              onChange={(e) => setAbout(e.target.value)}
            />


            <label className="text-gray-700 font-semibold">Skills</label>
            <input
              className="px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400 transition-all"
              placeholder="My skills are ...!"
              type="skills"
              value={skills}
              onChange={(e) => setSkills(e.target.value)}
              autoComplete="new-password"
            />

            <label className="text-gray-700 font-semibold">Hometown</label>
            <input
              className="px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400 transition-all"
              placeholder="My hometown is ... !"
              type="hometown"
              value={hometown}
              onChange={(e) => setHometown(e.target.value)}
            />

            <label className="text-gray-700 font-semibold">Lives In</label>
            <input
              className="px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400 transition-all"
              placeholder="I Live In ...!"
              type="livesIn"
              value={liveIn}
              onChange={(e) => setLivesIn(e.target.value)}
            />
            <label className="text-gray-700 font-semibold">Profile Url</label>
            <input
              className="px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400 transition-all"
              placeholder="Profile URL"
              type="profileUrl"
              value={profileUrl}
              onChange={(e) => setProfileUrl(e.target.value)}
            />

            <label className="text-gray-700 font-semibold">Languages Known ?</label>
            <input
              className="px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400 transition-all"
              placeholder=""
              type="languagesKnown"
              value={languagesKnown}
              onChange={(e) => setLanguagesKnown(e.target.value)}
            />

            <label className="text-gray-700 font-semibold"> I am currently working in ?</label>
            <input
              className="px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400 transition-all"
              placeholder=""
              type="workingIn"
              value={workingIn}
              onChange={(e) => setWorkingIn(e.target.value)}
            />

            <label className="text-gray-700 font-semibold"> Education ? </label>
            <input
              className="px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400 transition-all"
              placeholder=""
              type="education"
              value={education}
              onChange={(e) => setEducation(e.target.value)}
            />

          </div>
          <button
            onClick={handleRegister}
            disabled={registerLoading}
            className={`mt-4 py-2 px-6 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg shadow-lg font-semibold animate-bounce transition-transform duration-300
              ${registerLoading ? 'opacity-70 cursor-not-allowed' : 'hover:scale-105 hover:from-purple-600 hover:to-pink-600'}
            `}
          >
            {registerLoading
              ? "Registering..."
              : registerSuccess
                ? "Registration Successful!"
                : "Register"
            }
          </button>
        </div>
        {/* Spacer for height */}
        <div className="invisible h-[700px]"></div>
      </div>

      {/* Animations keyframes (Tailwind CSS custom classes or add to your CSS) */}
      <style>
        {`
          .animate-fadeInDown {
            animation: fadeInDown 0.7s;
          }
          @keyframes fadeInDown {
            0% { opacity: 0; transform: translateY(-30px);}
            100% { opacity: 1; transform: translateY(0);}
          }
          .animate-fadeIn {
            animation: fadeIn 0.7s;
          }
          @keyframes fadeIn {
            0% { opacity: 0;}
            100% { opacity: 1;}
          }
        `}
      </style>
    </div>
  )
}

export default Login





// import axios from 'axios'
// import React, { useState } from 'react'
// import { useDispatch } from 'react-redux';
// import { useNavigate } from 'react-router-dom';
// import { getUser } from '../redux/userSlice';

// const fadeIn = "transition-all duration-700 ease-in-out opacity-100 translate-y-0";
// const fadeOut = "transition-all duration-700 ease-in-out opacity-0 -translate-y-10 pointer-events-none";

// const Login = () => {
//   const dispatch = useDispatch();
//   const navigate = useNavigate();

//   const [register, setRegister] = useState(false);
//   const [login, setLogin] = useState(true);

//   // login state
//   const [emailId, setEmailId] = useState("");
//   const [password, setPassword] = useState("");
//   const [loginSuccess, setLoginSuccess] = useState(false);
//   const [loginLoading, setLoginLoading] = useState(false);
//   const [error, setError] = useState("");

//   // register state
//   const [firstName, setFirstName] = useState("");
//   const [lastName, setLastName] = useState("");
//   const [gender, setGender] = useState("");
//   const [age, setAge] = useState("");
//   const [liveIn, setLivesIn] = useState("");
//   const [hometown, setHometown] = useState("");
//   const [skills, setSkills] = useState("");
//   const [about, setAbout] = useState("");
//   const [languagesKnown, setLanguagesKnown] = useState("");
//   const [workingIn, setWorkingIn] = useState("");
//   const [education, setEducation] = useState("");

//   // file upload
//   const [profileUrl, setProfileUrl] = useState(null); // file object
//   const [preview, setPreview] = useState(""); // preview url

//   const [registerSuccess, setRegisterSuccess] = useState(false);
//   const [registerLoading, setRegisterLoading] = useState(false);

//   const handleLogin = async () => {
//     setLoginLoading(true);
//     setLoginSuccess(false);
//     try {
//       const getLogged = await axios.post("https://insta-backend-k0i9.onrender.com/login", {
//         emailId,
//         password
//       }, { withCredentials: true });

//       setLoginSuccess(true);
//       navigate('/timeline');
//       localStorage.setItem('token', getLogged.data.token);
//       dispatch(getUser(getLogged.data.data));
//     } catch (error) {
//       setLoginSuccess(false);
//       setError(error.response?.data || "Login failed");
//     } finally {
//       setLoginLoading(false);
//     }
//   };

//   const handleRegister = async () => {
//     setRegisterLoading(true);
//     setRegisterSuccess(false);
//     try {
//       const formData = new FormData();
//       formData.append("firstName", firstName);
//       formData.append("lastName", lastName);
//       formData.append("gender", gender);
//       formData.append("age", age);
//       formData.append("emailId", emailId);
//       formData.append("password", password);
//       formData.append("skills", skills);
//       formData.append("liveIn", liveIn);
//       formData.append("hometown", hometown);
//       formData.append("about", about);
//       formData.append("workingIn", workingIn);
//       formData.append("education", education);
//       formData.append("languagesKnown", languagesKnown);

//       if (profileUrl) {
//         formData.append("profilePic", profileUrl); // must match multer field name
//       }

//       const getRegistered = await axios.post("https://insta-backend-k0i9.onrender.com/signup", formData, {
//         headers: { "Content-Type": "multipart/form-data" },
//       });

//       if (getRegistered) {
//         setRegisterSuccess(true);
//         setRegister(false);
//         setLogin(true);
//       }
//     } catch (error) {
//       setRegisterSuccess(false);
//       console.log(error);
//     } finally {
//       setRegisterLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 transition-colors duration-700 ">
//       <div className="mb-8">
//         {login && (
//           <div className={`cursor-pointer text-blue-600 hover:underline text-lg font-medium ${login ? fadeIn : fadeOut}`}>
//             <p onClick={() => { setRegister(true); setLogin(false); setLoginSuccess(false); }}>
//               Don't have an account? <span className="font-bold text-purple-600">Sign Up</span>
//             </p>
//           </div>
//         )}
//         {register && (
//           <div className={`cursor-pointer text-purple-600 hover:underline text-lg font-medium ${register ? fadeIn : fadeOut}`}>
//             <p onClick={() => { setLogin(true); setRegister(false); setRegisterSuccess(false); }}>
//               Already have an account? <span className="font-bold text-blue-600">Login</span>
//             </p>
//           </div>
//         )}
//       </div>
//       <p className='text-red-600'>{error}</p>

//       <div className="relative w-full max-w-2xl">
//         {/* Login Form */}
//         <div className={`absolute top-0 left-0 w-full ${login ? fadeIn : fadeOut} bg-white rounded-xl shadow-2xl p-10 flex flex-col gap-8`}>
//           <h2 className="text-3xl font-bold text-center text-blue-700 mb-4 animate-fadeInDown">Login</h2>
//           <div className="flex flex-col gap-4 animate-fadeIn">
//             <label className="text-gray-700 font-semibold">Email</label>
//             <input
//               className="px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all"
//               placeholder="Email"
//               value={emailId}
//               onChange={(e) => setEmailId(e.target.value)}
//               autoComplete="username"
//             />
//           </div>
//           <div className="flex flex-col gap-4 animate-fadeIn">
//             <label className="text-gray-700 font-semibold">Password</label>
//             <input
//               className="px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all"
//               placeholder="Password"
//               type="password"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               autoComplete="current-password"
//             />
//           </div>
//           <button
//             onClick={handleLogin}
//             disabled={loginLoading}
//             className={`mt-4 py-2 px-6 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg shadow-lg font-semibold animate-bounce transition-transform duration-300
//               ${loginLoading ? 'opacity-70 cursor-not-allowed' : 'hover:scale-105 hover:from-blue-600 hover:to-purple-600'}
//             `}
//           >
//             {loginLoading
//               ? "Logging in..."
//               : loginSuccess
//                 ? "Login Successful!"
//                 : "Login"
//             }
//           </button>
//         </div>

//         {/* Register Form */}
//         <div className={`absolute top-0 left-0 w-full ${register ? fadeIn : fadeOut} bg-white rounded-xl shadow-2xl p-10 flex flex-col gap-6`}>
//           <h2 className="text-3xl font-bold text-center text-purple-700 mb-4 animate-fadeInDown">Register</h2>
          
//           {/* First & Last Name */}
//           <div className="flex flex-row gap-6 animate-fadeIn">
//             <div className="flex flex-col gap-3 w-1/2">
//               <label className="text-gray-700 font-semibold">First Name</label>
//               <input className="px-4 py-2 rounded-lg border border-gray-300" value={firstName} onChange={(e) => setFirstName(e.target.value)} />
//             </div>
//             <div className="flex flex-col gap-3 w-1/2">
//               <label className="text-gray-700 font-semibold">Last Name</label>
//               <input className="px-4 py-2 rounded-lg border border-gray-300" value={lastName} onChange={(e) => setLastName(e.target.value)} />
//             </div>
//           </div>

//           {/* Profile Picture Upload */}
//           <div className="flex flex-col gap-3 animate-fadeIn">
//             <label className="text-gray-700 font-semibold">Profile Picture</label>
//             <input type="file" accept="image/*" onChange={(e) => {
//               setProfileUrl(e.target.files[0]);
//               setPreview(URL.createObjectURL(e.target.files[0]));
//             }} />
//             {preview && (
//               <img src={preview} alt="preview" className="w-24 h-24 rounded-full mt-2 object-cover" />
//             )}
//           </div>

//           {/* More fields */}
//           <input className="px-4 py-2 rounded-lg border border-gray-300" placeholder="Gender" value={gender} onChange={(e) => setGender(e.target.value)} />
//           <input className="px-4 py-2 rounded-lg border border-gray-300" placeholder="Age" type="number" value={age} onChange={(e) => setAge(e.target.value)} />
//           <input className="px-4 py-2 rounded-lg border border-gray-300" placeholder="Email" value={emailId} onChange={(e) => setEmailId(e.target.value)} />
//           <input className="px-4 py-2 rounded-lg border border-gray-300" placeholder="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
//           <input className="px-4 py-2 rounded-lg border border-gray-300" placeholder="About" value={about} onChange={(e) => setAbout(e.target.value)} />
//           <input className="px-4 py-2 rounded-lg border border-gray-300" placeholder="Skills" value={skills} onChange={(e) => setSkills(e.target.value)} />
//           <input className="px-4 py-2 rounded-lg border border-gray-300" placeholder="Hometown" value={hometown} onChange={(e) => setHometown(e.target.value)} />
//           <input className="px-4 py-2 rounded-lg border border-gray-300" placeholder="Lives In" value={liveIn} onChange={(e) => setLivesIn(e.target.value)} />
//           <input className="px-4 py-2 rounded-lg border border-gray-300" placeholder="Languages Known" value={languagesKnown} onChange={(e) => setLanguagesKnown(e.target.value)} />
//           <input className="px-4 py-2 rounded-lg border border-gray-300" placeholder="Working In" value={workingIn} onChange={(e) => setWorkingIn(e.target.value)} />
//           <input className="px-4 py-2 rounded-lg border border-gray-300" placeholder="Education" value={education} onChange={(e) => setEducation(e.target.value)} />

//           <button
//             onClick={handleRegister}
//             disabled={registerLoading}
//             className={`mt-4 py-2 px-6 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg shadow-lg font-semibold animate-bounce transition-transform duration-300
//               ${registerLoading ? 'opacity-70 cursor-not-allowed' : 'hover:scale-105 hover:from-purple-600 hover:to-pink-600'}
//             `}
//           >
//             {registerLoading
//               ? "Registering..."
//               : registerSuccess
//                 ? "Registration Successful!"
//                 : "Register"
//             }
//           </button>
//         </div>
//         <div className="invisible h-[700px]"></div>
//       </div>
//     </div>
//   )
// }

// export default Login
