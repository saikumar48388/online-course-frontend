import { useState, useEffect } from "react";
import "./login.css"; // <-- Add this line

export default function LoginPage({ onLogin }) {
  const [tab, setTab] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [signupEmail, setSignupEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");

  const [captcha, setCaptcha] = useState("");
  const [userCaptcha, setUserCaptcha] = useState("");

  const generateCaptcha = () => {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let text = "";
    for (let i = 0; i < 5; i++) text += chars[Math.floor(Math.random() * chars.length)];
    setCaptcha(text);
  };

  useEffect(() => {
    generateCaptcha();
  }, [tab]);

  const handleLogin = () => {
    if (userCaptcha !== captcha) {
      alert("❌ Captcha incorrect!");
      generateCaptcha();
      setUserCaptcha("");
      return;
    }
    onLogin(email.split("@")[0]);
  };

  const handleSignup = () => {
    if (userCaptcha !== captcha) {
      alert("❌ Captcha incorrect!");
      return;
    }

    alert("Account created successfully 🎉 Now Login");
    setTab("login");
  };

  return (
    <div className="login-container">
      <h1 className="title">LMS Portal</h1>

      <div className="login-box">
        
        <div className="tab-row">
          <button className={tab === "login" ? "tab active" : "tab"} onClick={() => setTab("login")}>
            Login
          </button>
          <button className={tab === "signup" ? "tab active" : "tab"} onClick={() => setTab("signup")}>
            Sign Up
          </button>
        </div>

        {tab === "login" && (
          <>
            <input className="input" placeholder="Email Address" value={email} onChange={(e) => setEmail(e.target.value)} />
            <input className="input" placeholder="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />

            <div className="captcha-wrap">
              <span className="captcha-text">{captcha}</span>
              <button className="refresh" onClick={generateCaptcha}>↻</button>
            </div>

            <input
              className="input"
              placeholder="Enter Captcha"
              value={userCaptcha}
              onChange={(e) => setUserCaptcha(e.target.value)}
            />

            <button className="btn" onClick={handleLogin}>Log In</button>
          </>
        )}

        {tab === "signup" && (
          <>
            <input className="input" placeholder="Email" value={signupEmail} onChange={(e) => setSignupEmail(e.target.value)} />
            <input className="input" placeholder="Password" value={signupPassword} onChange={(e) => setSignupPassword(e.target.value)} />

            <div className="captcha-wrap">
              <span className="captcha-text">{captcha}</span>
              <button className="refresh" onClick={generateCaptcha}>↻</button>
            </div>

            <input
              className="input"
              placeholder="Enter Captcha"
              value={userCaptcha}
              onChange={(e) => setUserCaptcha(e.target.value)}
            />

            <button className="btn" onClick={handleSignup}>Create Account</button>
          </>
        )}
      </div>
    </div>
  );
}
