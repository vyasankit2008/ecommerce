"use client";

import { useEffect, useState } from "react";

export default function useAuth() {
  const [role, setRole] = useState<string | null>(null);

  useEffect(() => {
    setRole(localStorage.getItem("role"));
  }, []);

  function logout() {
    localStorage.clear();

    window.location.href = "/login";
  }

  return {
    role,
    logout,
  };
}
