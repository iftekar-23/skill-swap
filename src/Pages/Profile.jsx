import React, { useContext, useState } from "react";
import { AuthContext } from "../Provider/AuthProvider";
import { toast } from "react-toastify";

const Profile = () => {
  const { user, updateUser, setUser } = useContext(AuthContext);
  const [editing, setEditing] = useState(false); 
  const [name, setName] = useState(user?.displayName || "");
  const [photo, setPhoto] = useState(user?.photoURL || "");
  const [loading, setLoading] = useState(false);

  const handleUpdate = (e) => {
    e.preventDefault();
    setLoading(true);

    updateUser({ displayName: name, photoURL: photo })
      .then(() => {
  
        setUser({ ...user, displayName: name, photoURL: photo });
        toast.success("Profile updated successfully!");
        setEditing(false);
        setLoading(false);
      })
      .catch((err) => {
        toast.error("Failed to update profile!");
        console.error(err);
        setLoading(false);
      });
  };

  return (
    <div className="max-w-4xl mx-auto mt-20 p-6">
      <div className="bg-white shadow-xl rounded-2xl overflow-hidden flex flex-col md:flex-row">
        
    
        <div className="md:w-1/3 bg-blue-50 flex justify-center items-center p-6">
          <img
            src={user?.photoURL || "https://via.placeholder.com/150"}
            alt={user?.displayName || "User"}
            className="w-40 h-40 rounded-full border-4 border-blue-600 object-cover shadow-lg"
          />
        </div>


        <div className="md:w-2/3 p-6 flex flex-col justify-center space-y-4">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">My Profile</h2>


          <div className="space-y-2">
            <p className="text-blue-700"><span className="font-semibold text-blue-800">Name:</span> {user?.displayName}</p>
            <p className="text-blue-700"><span className="font-semibold text-blue-800">Email:</span> {user?.email}</p>
            <p className="text-blue-800"><span className="font-semibold ">Photo URL:</span> {user?.photoURL || "N/A"}</p>
          </div>

 
          {!editing && (
            <button
              onClick={() => setEditing(true)}
              className="mt-4 w-40 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg shadow-md transition-transform transform hover:scale-105"
            >
              Update Profile
            </button>
          )}

          {editing && (
            <form onSubmit={handleUpdate} className="space-y-4 mt-4">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your Name"
                className="w-full border text-blue-600 border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-600"
                required
              />
              <input
                type="text"
                value={photo}
                onChange={(e) => setPhoto(e.target.value)}
                placeholder="Photo URL"
                className="w-full border text-blue-500  border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
              <div className="flex gap-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg shadow-md transition-transform transform hover:scale-105"
                >
                  {loading ? "Updating..." : "Save"}
                </button>
                <button
                  type="button"
                  onClick={() => setEditing(false)}
                  className="bg-gray-400 hover:bg-gray-500 text-white font-semibold py-2 px-4 rounded-lg shadow-md transition-transform transform hover:scale-105"
                >
                  Cancel
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
