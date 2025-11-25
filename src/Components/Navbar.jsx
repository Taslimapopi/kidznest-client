// 

"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getAuth, onAuthStateChanged, signOut } from "firebase/auth";
import { app } from "@/lib/firebase"; // update with your path

export default function Navbar() {
  // const auth = getAuth(app);
  // const [user, setUser] = useState(null);

  // useEffect(() => {
  //   const unsubscribe = onAuthStateChanged(auth, (loggedUser) => {
  //     setUser(loggedUser);
  //   });
  //   return () => unsubscribe();
  // }, []);
 const user = false
  const routes = (
    <>
      <li><Link href="/" className="hover:text-rose-600">Home</Link></li>
      <li><Link href="/all-toys" className="hover:text-rose-600">All Toys</Link></li>
      <li><Link href="/add-toys" className="hover:text-rose-600">Add Toys</Link></li>
      {/* <li><Link href="/contact" className="hover:text-rose-600">Contact</Link></li> */}
    </>
  );

  return (
    <div className="navbar bg-base-100 shadow-sm sticky top-0 z-50 ">
      <div className="navbar-start">
        {/* Mobile Menu */}
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </div>
          <ul tabIndex={0} className="menu menu-sm dropdown-content bg-base-100 rounded-box mt-3 w-52 p-2 shadow">
            {routes}

            {/* Show Add/Manage only after login */}
            {/* {user && (
              <>
                <li><Link href="/add-toys">Add Toys</Link></li>
                <li><Link href="/manage-toys">Manage Toys</Link></li>
              </>
            )} */}
          </ul>
        </div>

        {/* Logo */}
        {/* <Link href="/" className="btn btn-ghost text-xl font-bold">kidZNest</Link> */}
         {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-rose-600 text-white rounded-md flex items-center justify-center font-bold">
              KN
            </div>
            <span className="font-semibold text-lg">Kidznest</span>
          </div>
      </div>

      {/* Desktop Menu */}
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">{routes}</ul>
      </div>

      <div className="navbar-end">
        {/* If NOT logged in → show Login/Register */}
        {!user && (
          <div className="flex items-center gap-2">
            <Link href="/login" className="btn btn-outline px-4 py-2 border rounded-md hover:bg-rose-50">Login</Link>
            <Link href="/register" className="btn px-4 py-2 bg-rose-600 text-white rounded-md hover:bg-rose-700">Register</Link>
          </div>
        )}

        {/* If logged in → show Avatar Dropdown */}
        {user && (
          <div className="dropdown dropdown-end">
            <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
              <div className="w-10 rounded-full">
                <img
                  src={user?.photoURL || "https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"}
                  alt="User"
                />
              </div>
            </div>

            <ul tabIndex={0} className="menu menu-sm dropdown-content bg-base-100 rounded-box mt-3 w-56 p-3 shadow">
              <li>
                <p className="font-semibold">
                  {user?.displayName || "User"}
                </p>
              </li>
              <li><Link href="/add-toys">Add Toys</Link></li>
              <li><Link href="/manage-toys">Manage Toys</Link></li>
              <li><button onClick={() => signOut(auth)}>Logout</button></li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
