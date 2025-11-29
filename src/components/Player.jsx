import React from "react";

const Player = ({name, team, nationality, jerseyNumber, age, imageURL}) => {
  return (
    <div className="max-w-sm w-70 rounded overflow-hidden shadow-lg bg-white m-20">
      <img
        className="w-full h-48 object-cover object-top"
        src={imageURL}
        alt="Player"
      />
      <div className="px-6 py-4">
        <div className="font-bold text-xl mb-2">{name}</div>
        <p className="text-gray-700 text-base">
          Team: {team} <br />
          Nationality: {nationality} <br />
          Age: {age} <br />
          Jersey Number: {jerseyNumber}
        </p>
      </div>
    </div>
  );
};

export default Player;
