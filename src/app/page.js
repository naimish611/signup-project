"use client";

import { useState } from "react";
import styles from "../app/page.module.css";
import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import Image from "next/image";
import { Typography , Box } from "@mui/material";


import first from "../assets/Button [social-icon-btn].svg";
import second from "../assets/Div [intercom-lightweight-app-launcher].svg";
import third from "../assets/logo 1.svg";
import fourth from "../assets/vector 1.svg";

export default function Signup() {
  const [form, setForm] = useState({
    firstname: "",
    lastname: "",
    email: "",
    password: "",
    mobile: "",
    dob: "",
    terms: false,
    privacy: false,
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const hashPassword = (pwd) => btoa(pwd);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  const toggleShow = () => setShowPassword((prev) => !prev);

  const validate = () => {
    if (
      !form.firstname ||
      !form.lastname ||
      !form.email ||
      !form.password ||
      !form.mobile ||
      !form.dob
    )
      return "All fields required";
    if (!form.terms || !form.privacy) return "You must agree to Terms & Privacy";
    return null;
  };

 const BASE_URL = "https://atologistinfotech.com/api";

const handleSubmit = async (e) => {
  e.preventDefault();
  const validation = validate();
  if (validation) {
    setError(validation);
    return;
  }
  setError("");
  try {
    const res = await fetch(`${BASE_URL}/register.php`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        firstname: form.firstname,
        lastname: form.lastname,
        email: form.email,
        encryptpassword: hashPassword(form.password),
        mobile: form.mobile,
        dob: form.dob,
      }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Signup failed");
    setSuccess(true);
  } catch (err) {
    setError(err.message);
  }
};


  return (
    <div className={styles.signupPage}>
      <header className={styles.header}>
        <Image src={third} alt="Logo" />
        <Typography variant="body2" component="div">
          Already have an account? <a href="/">Sign In</a>
        </Typography>
      </header>
      <div className={styles.signupContainer}>
        <div className={styles.formSection}>
          <Typography variant="h1" component="h2" >
            Welcome To Atologist Infotech
          </Typography>
          <Typography variant="body1" >
            Create your account
          </Typography>
          <button className={styles.google}>
            <Image src={first} alt="Google" />
          </button>
          <div className={styles.orDivider}>OR</div>
          <form className={styles.signupForm} onSubmit={handleSubmit}>
            <div className={styles.row}>
              <div className={styles.inputGroup}>
                <Typography  component="label" htmlFor="firstname">
                  First Name
                </Typography>
                <input
                  type="text"
                  name="firstname"
                  id="firstname"
                  placeholder="Enter your first name"
                  value={form.firstname}
                  onChange={handleChange}
                />
              </div>
              <div className={styles.inputGroup}>
                <Typography  component="label" htmlFor="lastname">
                  Last Name
                </Typography>
                <input
                  type="text"
                  name="lastname"
                  id="lastname"
                  placeholder="Enter your last name"
                  value={form.lastname}
                  onChange={handleChange}
                />
              </div>
            </div>
            <Typography  component="label" htmlFor="email">
              Email
            </Typography>
            <input
              type="email"
              name="email"
              id="email"
              placeholder="Enter your email"
              value={form.email}
              onChange={handleChange}
            />
            <Typography  component="label" htmlFor="mobile">
              Mobile
            </Typography>
            <input
              type="text"
              name="mobile"
              id="mobile"
              placeholder="Enter your mobile number"
              value={form.mobile}
              onChange={handleChange}
            />

            <Box sx={{ position: "relative", width: "100%" }}>
              <Typography  component="label" htmlFor="password" sx={{ mb: 1, color: "#333", fontWeight: 600 }}>
                Password
              </Typography>
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                name="password"
                placeholder="Enter your password"
                value={form.password}
                onChange={handleChange}
                style={{ paddingRight: "40px", width: "100%", padding: "10px 12px", borderRadius: 5, border: "1px solid transparent", fontSize: "1rem" }}
              />
              <button
                type="button"
                onClick={toggleShow}
                aria-label={showPassword ? "Hide" : "Show"}
                style={{
                  position: "absolute",
                  right: "12px",
                  top: "60%",
                  transform: "translateY(-50%)",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  padding: 0,
                }}
              >
                {showPassword ? <VisibilityIcon /> : <VisibilityOffIcon />}
              </button>
            </Box>

            <Typography  component="label" htmlFor="dob">
              DOB
            </Typography>
            <input
              type="date"
              name="dob"
              id="dob"
              placeholder="Enter your date of birth"
              value={form.dob}
              onChange={handleChange}
            />

            <Typography component="label" htmlFor="terms" sx={{ fontWeight: 600 }}>
              I agree to
            </Typography>
            <label className={styles.agreeRow}>
              <input
                type="checkbox"
                name="terms"
                id="terms"
                checked={form.terms}
                onChange={handleChange}
              />
              Terms of Service
              <input
                type="checkbox"
                name="privacy"
                id="privacy"
                checked={form.privacy}
                onChange={handleChange}
              />
              Privacy Policy
            </label>
            <button type="submit" className={styles.createBtn}>
              Create Account
            </button>
            {error && <Typography color="error" >{error}</Typography>}
            {success && <Typography color="success.main">Signup successful!</Typography>}
          </form>
        </div>
        <div className={styles.imageSection}>
          <Image src={fourth} alt="Signup" />
        </div>
      </div>

      <div className={styles.imageSectionchat}>
        <Image src={second} alt="Right" />
      </div>
    </div>
  );
}
