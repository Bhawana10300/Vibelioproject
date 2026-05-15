import { useEffect, useState } from "react";
import { getProfile } from "../Services/api.js"

export default function Profile() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const fetchProfile = async () => {
      const token = localStorage.getItem("token");
      const res = await getProfile(token);
      setUser(res.data);
    };
    fetchProfile();
  }, []);

  return (
    <div className="p-10">
      {user && (
        <>
          <img src={user.avatar} className="w-20 rounded-full"/>
          <h2>{user.name}</h2>
          <p>{user.email}</p>
        </>
      )}
    </div>
  );
}