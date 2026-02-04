"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useUser } from "../../util/UserContext";
import axios from "axios";
import { toast } from "react-toastify";

import Nav from "react-bootstrap/Nav";
import Spinner from "react-bootstrap/Spinner";

import ProfileCard from "./ProfileCard";
import "./Discover.css";

const Discover = () => {
  const router = useRouter();
  const { user, setUser } = useUser();

  const [loading, setLoading] = useState(false);
  const [discoverUsers, setDiscoverUsers] = useState([]);
  const [webDevUsers, setWebDevUsers] = useState([]);
  const [mlUsers, setMlUsers] = useState([]);
  const [otherUsers, setOtherUsers] = useState([]);

  useEffect(() => {
    const getUser = async () => {
      try {
        setLoading(true);
        const { data } = await axios.get(`/user/registered/getDetails`);
        setUser(data.data);
        localStorage.setItem("userInfo", JSON.stringify(data.data));
      } catch (error) {
        toast.error("Session expired");
        localStorage.removeItem("userInfo");
        setUser(null);
        await axios.get("/auth/logout");
        router.push("/login");
      }
    };

    const getDiscoverUsers = async () => {
      try {
        const { data } = await axios.get("/user/discover");
        setDiscoverUsers(data.data.forYou);
        setWebDevUsers(data.data.webDev);
        setMlUsers(data.data.ml);
        setOtherUsers(data.data.others);
      } catch (error) {
        toast.error("Failed to load users");
        router.push("/login");
      } finally {
        setLoading(false);
      }
    };

    getUser();
    getDiscoverUsers();
  }, []);

  return (
    <div className="discover-page">
      <div className="content-container">
        <div className="nav-bar">
          <Nav className="flex-column">
            <Nav.Link href="#for-you">For You</Nav.Link>
            <Nav.Link href="#popular">Popular</Nav.Link>
            <Nav.Link href="#web-development">Web Development</Nav.Link>
            <Nav.Link href="#machine-learning">Machine Learning</Nav.Link>
            <Nav.Link href="#others">Others</Nav.Link>
          </Nav>
        </div>

        <div className="heading-container">
          {loading ? (
            <div className="d-flex justify-content-center align-items-center" style={{ height: "50vh" }}>
              <Spinner animation="border" />
            </div>
          ) : (
            <>
              <h1 id="for-you">For You</h1>
              <div className="profile-cards">
                {discoverUsers?.length ? (
                  discoverUsers.map((u) => (
                    <ProfileCard
                      key={u.username}
                      profileImageUrl={u.picture}
                      name={u.name}
                      rating={u.rating || 5}
                      bio={u.bio}
                      skills={u.skillsProficientAt}
                      username={u.username}
                    />
                  ))
                ) : (
                  <h3>No users</h3>
                )}
              </div>

              <h1 id="popular">Popular</h1>

              <h2 id="web-development">Web Development</h2>
              <div className="profile-cards">
                {webDevUsers?.map((u) => (
                  <ProfileCard
                    key={u.username}
                    profileImageUrl={u.picture}
                    name={u.name}
                    rating={4}
                    bio={u.bio}
                    skills={u.skillsProficientAt}
                    username={u.username}
                  />
                ))}
              </div>

              <h2 id="machine-learning">Machine Learning</h2>
              <div className="profile-cards">
                {mlUsers?.map((u) => (
                  <ProfileCard
                    key={u.username}
                    profileImageUrl={u.picture}
                    name={u.name}
                    rating={4}
                    bio={u.bio}
                    skills={u.skillsProficientAt}
                    username={u.username}
                  />
                ))}
              </div>

              <h2 id="others">Others</h2>
              <div className="profile-cards">
                {otherUsers?.map((u) => (
                  <ProfileCard
                    key={u.username}
                    profileImageUrl={u.picture}
                    name={u.name}
                    rating={4}
                    bio={u.bio}
                    skills={u.skillsProficientAt}
                    username={u.username}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Discover;
