# SkillSwap 🔄

![React](https://img.shields.io/badge/React-17.0.2-blue?logo=react&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-auth-orange?logo=firebase&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.3.3-blue?logo=tailwind-css&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green)

SkillSwap is a modern skill-sharing platform built with **React**, **Firebase Authentication**, and **Tailwind CSS**. Users can browse skills, book sessions, register/login, update their profiles, and authenticate with Google. The platform is fully responsive and optimized for a seamless experience.

---

## 🚀 Live Demo

[Live Demo Link](https://your-deployed-project-link.com)

---

## 🎯 Features

- **Authentication**
  - Email/password login & registration
  - Google social login
  - Logout
  - Forgot password with reset email

- **User Profile**
  - Display user info: name, email, profile picture
  - Update profile details (name & photo)

- **Skills**
  - Browse popular skills
  - Skill details page (private route, login required)
  - Book skill sessions

- **Responsive Design**
  - Fully responsive for mobile & desktop
  - Smooth animations with **Framer Motion**
  - Scroll animations with **AOS**

- **Notifications**
  - Success/error notifications with **React Toastify**

---

## 🛠 Tech Stack

| Category          | Tools & Libraries                                    |
|------------------|------------------------------------------------------|
| **Frontend**      | React, Tailwind CSS, DaisyUI                        |
| **Routing**       | React Router v6                                     |
| **State**         | React Context API                                   |
| **Authentication**| Firebase Auth (Email/Password + Google)            |
| **Data**          | Local JSON (`skills.json`)                           |
| **Animations**    | Framer Motion, AOS                                  |
| **Notifications** | React Toastify                                      |

---

## 📂 Folder Structure

src/
│
├─ Components/ # Reusable components like Navbar, SkillCard
├─ Pages/ # Pages: Home, Login, Register, Profile, SkillDetails
├─ Provider/ # AuthContext & PrivateRoute
├─ Layouts/ # HomeLayout, AuthLayout
├─ Assets/ # Images and icons
├─ Firebase/ # Firebase config
├─ skills.json # Sample skill data
└─ App.jsx



📝 Usage

Navigate to /auth/register to create a new account.

Login using email/password or Google login.

Browse skills on the home page.

Click a skill to view details (login required).

Book sessions using the form on the skill details page.

Update your profile from /profile.

Reset password using "Forgot Password" on the login page.



👋 Acknowledgements

React

Firebase

Tailwind CSS

DaisyUI

Framer Motion

React Toastify