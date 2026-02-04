import React from "react";
import "./Card.css";
import Link from "next/link";

const RequestCard = ({ picture, bio, name, skills, rating, username }) => {
  console.log(skills);
  return (
    <div className="card-container">
      <img className="img-container" src={picture} alt="user" />
      <h3>{name}</h3>
      <h6>Rating : {rating}</h6>
      <p>{bio}</p>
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

export default RequestCard;
