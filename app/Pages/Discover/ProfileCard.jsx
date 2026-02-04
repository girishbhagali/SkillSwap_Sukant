"use client";

import Card from "react-bootstrap/Card";
import "./Card.css";
import Link from "next/link";

const ProfileCard = ({ profileImageUrl, bio, name, skills = [], rating, username }) => {
  return (
    <div className="card-container">
      <img className="img-container" src={profileImageUrl} alt="user" />
      <h3>{name}</h3>
      <h6>Rating: {rating} ⭐</h6>

      <p style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", width: "150px" }}>
        {bio}
      </p>

      <div className="prof-buttons">
        <Link href={`/profile/${username}`}>
          <button className="primary ghost">View Profile</button>
        </Link>
      </div>

      <div className="profskills">
        <h6>Skills</h6>
        <div className="profskill-boxes">
          {skills.map((skill, index) => (
            <div key={index} className="profskill-box">
              <span className="skill">{skill}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProfileCard;
