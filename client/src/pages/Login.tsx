import { useState } from "react";
import { FcGoogle } from "react-icons/fc";
import toast from "react-hot-toast";
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { auth } from "../firebase";
import { useLoginMutation } from "../redux/api/userAPI";
import { FetchBaseQueryError } from "@reduxjs/toolkit/query";
import { MessageResponse } from "../types/api-types";

const Login = () => {
  const [gender, setGender] = useState("");
  const [DOB, setDOB] = useState("");

  const [login] = useLoginMutation();

  const loginHandler = async () => {
    try {
      const provider = new GoogleAuthProvider();
      const { user } = await signInWithPopup(auth, provider);

      const res = await login({
        name: user.displayName!,
        email: user.email!,
        photo: user.photoURL!,
        gender,
        role: "user",
        dob: DOB,
        _id: user.uid,
      });

      if ("data" in res && res.data) {
        toast.success(res.data.message);
      } else {
        const error = res.error as FetchBaseQueryError;
        const messageRes = error.data as MessageResponse;
        toast.error(messageRes.message);
      }

      console.log(user);
    } catch (error) {
      toast.error("Sign In Failed!");
    }
  };

  return (
    <div className="login">
      <main>
        <h1>Login</h1>
        <div>
          <label>Gender</label>
          <select value={gender} onChange={(e) => setGender(e.target.value)}>
            <option value="">Select Gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>

          <label>Bate Of Birth</label>
          <input
            type="date"
            required
            value={DOB}
            onChange={(e) => setDOB(e.target.value)}
          ></input>
        </div>
        <div>
          <p>Already registered? Sign in </p>
          <button onClick={loginHandler}>
            <FcGoogle /> <span>Sign in with Google</span>
          </button>
        </div>
      </main>
    </div>
  );
};

export default Login;
