import React from "react";
import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import "./SignUp.css";

function SignUp() {
  const { register, handleSubmit, reset } = useForm();

  const registerLogics = (userdata) => {
    const users = JSON.parse(localStorage.getItem("users")) || [];
    users.push(userdata);

    localStorage.setItem("users", JSON.stringify(users));
    alert("SignUp successful!");
    reset();
  };

  return (
    <div className="signup-container">
      <form
        className="signup-form"
        onSubmit={handleSubmit(registerLogics)}
      >
        <h1>Create Account</h1>
        <p className="subtitle">
          Sign up to get started
        </p>

        <input
          type="text"
          placeholder="Enter User Name"
          aria-label="User name"
          {...register("name", { required: true })}
        />

        <input
          type="email"
          placeholder="Enter Email Address"
          aria-label="Email address"
          {...register("email", { required: true })}
        />

        <input
          type="password"
          placeholder="Enter Password"
          aria-label="Password"
          {...register("password", { required: true })}
        />

        <input
          type="tel"
          placeholder="Phone Number"
          aria-label="Phone number"
          {...register("phone", { required: true })}
        />

        <button type="submit">Sign Up</button>

        <p className="signin-text">
          Already have an account?{" "}
          <Link to="/signin">Sign In</Link>
        </p>
      </form>
    </div>
  );
}

export default SignUp;