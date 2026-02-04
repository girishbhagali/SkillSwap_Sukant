"use client";

import React, { useEffect, useState } from "react";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import Offcanvas from "react-bootstrap/Offcanvas";
import { Dropdown } from "react-bootstrap";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import axios from "axios";
import { useUser } from "../../util/UserContext";

/* ---------------- USER DROPDOWN ---------------- */

const UserProfileDropdown = () => {
  const { user, setUser } = useUser();
  const router = useRouter();

  const handleLogout = async () => {
    localStorage.removeItem("userInfo");
    setUser(null);

    try {
      await axios.get("/auth/logout");
    } catch (err) {
      console.log(err);
    }

    router.push("/login");
  };

  const CustomToggle = React.forwardRef(({ children, onClick }, ref) => (
    <div
      ref={ref}
      onClick={(e) => {
        e.preventDefault();
        onClick(e);
      }}
      style={{ display: "flex", alignItems: "center", cursor: "pointer" }}
    >
      <div
        style={{
          width: "32px",
          height: "32px",
          borderRadius: "50%",
          overflow: "hidden",
          marginRight: "10px",
        }}
      >
        <img
          src={user?.picture || "/avatar.png"}
          alt="User Avatar"
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </div>
      {children}
      &#x25bc;
    </div>
  ));

  const CustomMenu = React.forwardRef(
    ({ children, style, className, "aria-labelledby": labeledBy }, ref) => (
      <div ref={ref} style={style} className={className} aria-labelledby={labeledBy}>
        <ul className="list-unstyled">{children}</ul>
      </div>
    )
  );

  return (
    <Dropdown>
      <Dropdown.Toggle as={CustomToggle} id="dropdown-custom-components" />
      <Dropdown.Menu as={CustomMenu}>
        <Dropdown.Item onClick={() => router.push(`/profile/${user.username}`)}>
          Profile
        </Dropdown.Item>
        <Dropdown.Item onClick={handleLogout}>Logout</Dropdown.Item>
      </Dropdown.Menu>
    </Dropdown>
  );
};

/* ---------------- NAVBAR ---------------- */

const Header = () => {
  const [navUser, setNavUser] = useState(null);
  const { user } = useUser();
  const pathname = usePathname();
  const [discover, setDiscover] = useState(false);

  useEffect(() => {
    setNavUser(JSON.parse(localStorage.getItem("userInfo")));
  }, [user]);

  useEffect(() => {
    if (pathname.startsWith("/discover")) {
      setDiscover(true);
    } else {
      setDiscover(false);
    }
  }, [pathname]);

  return (
    <Navbar expand="md" style={{ backgroundColor: "#3BB4A1", zIndex: 998 }}>
      <Container fluid>
        <Navbar.Brand
          href="/"
          style={{ fontFamily: "Josefin Sans", color: "#2d2d2d", fontWeight: 500 }}
        >
          SKILL SWAP
        </Navbar.Brand>

        <Navbar.Toggle />
        <Navbar.Offcanvas placement="end">
          <Offcanvas.Header closeButton>
            <Offcanvas.Title style={{ color: "#028477" }}>
              SKILL SWAP
            </Offcanvas.Title>
          </Offcanvas.Header>

          <Offcanvas.Body>
            <Nav className="justify-content-end flex-grow-1 pe-3">
              <Nav.Link as={Link} href="/">Home</Nav.Link>

              {navUser ? (
                <>
                  <Nav.Link as={Link} href="/discover">Discover</Nav.Link>
                  <Nav.Link as={Link} href="/chats">Your Chats</Nav.Link>

                  {discover && (
                    <>
                      <Nav.Link href="#for-you" className="d-md-none">For You</Nav.Link>
                      <Nav.Link href="#popular" className="d-md-none">Popular</Nav.Link>
                      <Nav.Link href="#web-development" className="d-md-none">Web Dev</Nav.Link>
                      <Nav.Link href="#machine-learning" className="d-md-none">ML</Nav.Link>
                      <Nav.Link href="#others" className="d-md-none">Others</Nav.Link>
                    </>
                  )}

                  <Nav.Link as={Dropdown}>
                    <UserProfileDropdown />
                  </Nav.Link>
                </>
              ) : (
                <>
                  <Nav.Link as={Link} href="/about_us">About Us</Nav.Link>
                  <Nav.Link as={Link} href="/#why-skill-swap">Why SkillSwap</Nav.Link>
                  <Nav.Link as={Link} href="/login">Login/Register</Nav.Link>
                </>
              )}
            </Nav>
          </Offcanvas.Body>
        </Navbar.Offcanvas>
      </Container>
    </Navbar>
  );
};

export default Header;
