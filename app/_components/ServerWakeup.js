// components/ServerWakeup.js
"use client";

import { useEffect } from 'react';

export default function ServerWakeup() {
  useEffect(() => {
    // This code runs only once, when the website first loads.
    const wakeupUrl = `${process.env.NEXT_PUBLIC_API_BASE}/api/ping`;

    // We send a "fire-and-forget" request. We don't need to wait for the
    // response or do anything with it. The goal is just to hit the server.
    fetch(wakeupUrl).catch(err => {
      // We can log the error if the ping fails, but it's not critical.
      console.log("Server wakeup ping failed:", err.message);
    });
    
  }, []); // The empty array ensures this runs only once per session.

  return null; // This component renders nothing. It's invisible.
}