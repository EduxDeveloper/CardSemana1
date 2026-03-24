import React from "react";

const ProfileCard = ({ nombre, edad, profesion, ciudad }) => {
  return (
    <div className="card shadow" style={{ width: "18rem" }}>
      <div className="card-body text-center">
        <h5 className="card-title">{nombre}</h5>
        <p className="card-text">
          <strong>Edad:</strong> {edad} <br />
          <strong>Profesión:</strong> {profesion} <br />
          <strong>Ciudad:</strong> {ciudad}
        </p>
      </div>
    </div>
  );
};

export default ProfileCard;