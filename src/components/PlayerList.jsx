import React from "react";
import Player from "./Player";
import players from "../players";

const PlayerList = () => {
  return (
    <>
      <h1 className="text-center text-3xl mt-10">FIFA Players</h1>
      <div className="flex flex-wrap">
        {players.map((player, index) => (
          <Player key={index} {...player} />
        ))}
      </div>
    </>
  )
}

export default PlayerList