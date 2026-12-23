import React from "react";
import { useForm } from "react-hook-form";
import { useNavigate, Link } from "react-router-dom";
import SignUp from "./SignUp";
import "./SignIn.css";

function SignIn() {
  let { register, handleSubmit, reset } = useForm();

  let navigate = useNavigate();

  let signinLogics = (signinData) => {
    const registeredUsers = JSON.parse(localStorage.getItem("users")) || [];

    // Check the signin data present in registered users or not
    const validUser = registeredUsers.find(
      (user) =>
        user.email === signinData.email && user.password === signinData.password,
    );

    if (validUser) {
      localStorage.setItem("signedInUser", JSON.stringify(validUser));
      navigate("/home");

      // Refresh page
      window.location.reload();
    } else {
      alert("signin Faillllll Please wake up check code");
    }
  };
  return (
  <div className="signin-container">
    <form
      className="signin-form"
      onSubmit={handleSubmit(signinLogics)}
    >
      <h1>Welcome Back!</h1>
      <p className="subtitle">Sign in to your account to continue</p>

      <input
        type="email"
        placeholder="Email"
        {...register("email", { required: true })}
      />

      <input
        type="password"
        placeholder="Password"
        {...register("password", { required: true })}
      />

      <button type="submit">Sign In</button>

      <p className="signup-text">
        New User? <Link to="/signup">Sign Up</Link>
      </p>
    </form>
  </div>
);
}

export default SignIn;
