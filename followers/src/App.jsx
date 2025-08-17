import "./App.css";
import { useState } from "react";
import Profile from "./assets/images/profile.jpg";
function App() {
  const [followers, setfollowers] = useState(0);
  return (
    <>
      <div className="flex justify-around items-center bg-[#0B5563]">
        <div>
          <img className="max-w-50 rounded-[50%]" src={Profile} />
        </div>
        <div>
          <div className="flex justify-center items-center">
            <h2 className="font-bold text-4xl text-white">Scheeza-Ahmad</h2>

            <button
              className="border rounded-md font-bold p-2 m-5 bg-white text-[#0B5563]"
              onClick={() => {
                alert("It is edited");
              }}
            >
              Edit Profile
            </button>
            <button
              className="border rounded-md font-bold p-2 m-5 bg-white text-[#0B5563]"
              onClick={() => {
                alert("View Archieved");
              }}
            >
              View Archieve
            </button>
          </div>
          <div>
            <span className="text-white font-bold">{followers}</span>
            <button
              className="border rounded-md font-bold p-2 m-5 bg-white text-[#0B5563]"
              onClick={() => {
                setfollowers(followers + 1);
              }}
              onDoubleClick={() => {
                setfollowers(follower);
              }}
            >
              Follow
            </button>

            <button
              className="border rounded-md font-bold p-2 m-5 bg-white text-[#0B5563]"
              onClick={() => {
                setfollowers(followers - 1);
              }}
            >
              UnFollow
            </button>
          </div>
          <div>
            <h1 className="font-bold text-white">Scheeza</h1>
            <h1 className="font-bold text-white">Chasing dream's 🎓👩‍💻💫</h1>
            <h1 className="font-bold text-white">Catching memories🫰☺️</h1>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
