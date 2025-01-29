import React, { useEffect, useRef } from "react";

import io from 'socket.io-client';

import Phaser from "phaser";


import Home from "./Home";
import SelectWager from "./Home/SelectWager";
import Matching from "./Home/Matching";
import MatchingFound from "./Home/MatchingFound";
import StartGame from "./Home/StartGame";
import Round1 from "./Home/Round1";
import Round2 from "./Home/Round2";
import Round3 from "./Home/Round3";
import Round4 from "./Home/Round4";
import Round5 from "./Home/Round5";
import Round6 from "./Home/Round6";
import Round7 from "./Home/Round7";
import RoundLoading from "./Home/RoundLoading";
import Victory from "./Home/Victory";
import Defeat from "./Home/Defeat";
import GridLocked from "./Home/GridLocked";
import DataScene from './Data/DataScene';
import Dash from "./Data/Dash";
import LeaderBoard from "./Data/LeaderBoard";
import Deposit from "./Home/Deposit/Deposit";
import DepositQR from "./Home/Deposit/DepositQR";
import DepositCard from "./Home/Deposit/DepositCard";
import DepositedCard from "./Home/Deposit/DepositedCard";
import PlaceWager from "./Home/Deposit/PlaceWager";
import AcceptWager from "./Home/Deposit/AcceptWager";
import WaitingRoomCard from "./Home/Deposit/WaitingRoomCard";
import StakeScene from "./Stake/StakeScene";
import StakeCard from "./Stake/StakeCard";
import Staking from "./Stake/Staking";
import OverviewScene from "./Stake/OverviewScene";
import Success from "./Stake/Success";
import Failed from "./Stake/Failed";
import FriendScene from "./Friend/FriendScene";
import ReferralCard from "./Friend/ReferralCard";
import ExpandedCard from "./Friend/ExpandedCard";
import ProfileScene from "./Profile/ProfileScene";
import Navbar from "./Profile/Navbar";
import WalletCard from "./Profile/WalletCard";
import ProfileDepositCard from "./Profile/ProfileDepositCard";
import ProfileDepositQRCard from "./Profile/ProfileDepositQRCard";
import TxCard from "./Profile/TxCard";

const Game = () => {
  const gameRef = useRef(null);
  // const socket = useRef(null);
    const socket = io('http://localhost:3000');
    socket.emit('create', 'room1');
    socket.emit("join", { username: "Player1" });
    socket.on('event', (data) => {
      console.log(data);
    })
    socket.on("startgame", (data) => {
      console.log("Game started with players:", data);
    });
  useEffect(() => {
    // socket.current = io('http://localhost:3000');
    // socket.current.emit("join", { username: "Player1" });

    // socket.current.on("startgame", (data) => {
    //   console.log("Game started with players:", data.players);
    // });
    const config = {
      type: Phaser.AUTO,
      // type: Phaser.CANVAS,
      width: 400,
      height: 800,
      parent: gameRef.current,
            dom: {
                createContainer: true
            },

      backgroundColor: "#021744",
      scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH,
        // min: {
        //     width: 400,
        //     height: 800
        // },
        // max: {
        //     width: 800,
        //     height: 1600
        // }
    },
    // pixelArt: true,
      // loader: {
      //   baseURL: 'https://i.ibb.co/t8p496v/',
      //   crossOrigin: 'anonymous'
      // },
      resolution: window.devicePixelRatio || 1,
      scene: [
        
        Home,
        
        DataScene,
        
        Dash,
        LeaderBoard,
        
        Deposit,
        DepositQR,
        DepositCard,
        DepositedCard,
        PlaceWager,
        AcceptWager,
        WaitingRoomCard,

        StakeScene,
        StakeCard,
        Staking,
        Success,
        Failed,
        FriendScene,
        
        ReferralCard,
        ExpandedCard,
        ProfileScene,
        
        WalletCard,
        
        
        TxCard,
        
        Navbar,
        ProfileDepositCard,
        ProfileDepositQRCard,
        SelectWager,
        Matching,
        MatchingFound,
        StartGame,
        Round1,
        Round2,
        Round3,
        Round4,
        Round5,
        Round6,
        Round7,
        RoundLoading,
        Victory,
        Defeat,
        GridLocked,
        OverviewScene,
      ],
      //global value
      firstPlayer: null
    };

    const game = new Phaser.Game(config);

    return () => {
      game.destroy(true);
      socket.disconnect();
    };
  }, []);
  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        overflow: "hidden",
      }}
    >
      <div ref={gameRef} id="game-container"></div>
    </div>
  );
};

export default Game;

