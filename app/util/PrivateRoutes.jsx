"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function PrivateRoute({ children }) {
  const router = useRouter();

  useEffect(() => {
    const userInfo = localStorage.getItem("userInfo");

    if (!userInfo) {
      router.push("/login");
    }
  }, [router]);

  return children;
}
