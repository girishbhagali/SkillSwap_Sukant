"use client";

import { toast } from "react-toastify";
import axios from "axios";
import { useRouter } from "next/navigation";

const ApiCall = async (url, method, setUser, data) => {
  const router = useRouter();

  console.log("******** Inside ApiCall function ********");

  try {
    let response;

    if (method === "GET") {
      response = await axios.get(url);
    } else if (method === "POST") {
      response = await axios.post(url, data);
    }

    return response.data;
  } catch (error) {
    console.error("Error in API call:", error);
    setUser(null);

    const status = error?.response?.status;

    if (status === 401) {
      toast.error("You are not authorized. Please login.");
      router.push("/login");
    } else if (status === 404) {
      toast.error("Resource not found.");
      router.push("/");
    } else if (status === 500) {
      toast.error("Server error.");
      router.push("/");
    } else {
      toast.error("Something went wrong.");
      router.push("/");
    }
  }
};

export default ApiCall;
