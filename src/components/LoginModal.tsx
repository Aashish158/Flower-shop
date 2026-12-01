"use client";

import React, { useState } from "react";
import { useShop } from "@/context/ShopContext";

export default function LoginModal() {
  const { isLoggedIn, login, logout, showLoginModal, setShowLoginModal } = useShop();
  const [isSignup, setIsSignup] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  if (!showLoginModal) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // For mock purposes, treat both login and signup the same
    login(email, password);
    // After successful auth, close modal automatically
    setShowLoginModal(false);
  };

  const handleClose = () => {
    setShowLoginModal(false);
    setIsSignup(false);
    setEmail("");
    setPassword("");
  };

  const toggleMode = () => {
    setIsSignup(!isSignup);
  };

  return (
    <div className="login-modal-backdrop" onClick={handleClose}>
      <div className="login-modal" onClick={e => e.stopPropagation()}>
        <h2>{isSignup ? "Sign Up" : "Log In"}</h2>
        <form onSubmit={handleSubmit} className="login-form">
          <label>
            Email
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
            />
          </label>
          <label>
            Password
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
            />
          </label>
          <button type="submit" className="login-submit">
            {isSignup ? "Sign Up" : "Log In"}
          </button>
        </form>
        <button className="login-toggle" onClick={toggleMode} aria-label="Toggle login/signup">
          {isSignup ? "Already have an account? Log In" : "No account? Sign Up"}
        </button>
        <button className="login-close" onClick={handleClose} aria-label="Close login modal">
          ✕
        </button>
      </div>
    </div>
  );
}
