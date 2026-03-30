import { useEffect, useState } from "react";

export default function useAuth() {
  const [auth, setAuth] = useState({ loading: true, user: null });

  useEffect(() => {
    async function checkAuth() {
      try {
        const res = await fetch(
          `${import.meta.env.VITE_API_BASE}/api/auth/me`,
          {
            method: "GET",
            credentials: "include",
          }
        );

        if (!res.ok) {
          return setAuth({ loading: false, user: null });
        }

        const data = await res.json();
        setAuth({ loading: false, user: data.user });
      } catch (err) {
        console.error("Auth check failed:", err);
        setAuth({ loading: false, user: null });
      }
    }

    checkAuth();
  }, []);

  return auth; // { loading: boolean, user: object | null }
}
