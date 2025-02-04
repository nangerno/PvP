import socket from "../socket";

const StartGame = {
  key: "StartGame",
  preload: function () {
    const assets = [
      "player1",
      "player2",
      "home-background",
      "battlebg",
      "battlebanner",
      "question",
      "arrowleft",
      "hourlass",
      "unreveal",
      "mystery",
      "coinhead",
      "cointail",
      "red",
      "blue",
      "abilityButton1",
      "abilityButton2",
      "abilityButton3",
      "roundtrap",
      "roundmystery",
    ];
    assets.forEach((asset) => this.load.image(asset, `${asset}.png`));
    this.load.spritesheet("start-game", "home-background.png", {
      frameWidth: 5760 / 6,
      frameHeight: 5400 / 10,
    });
  },
  create: function () {
    socket.emit("message", { text: "Start Game" });
    socket.once("message", (data) => {
      if (!this.registry.get("isRedBot")) {
        console.log("preData", data.pre_data);
        this.registry.set("mysteryPos", data.pre_data.mysteryTilePos);
        this.registry.set("mysteryValue", data.pre_data.mysteryValue);
        this.registry.set("trapPos", data.pre_data.trapPos);
        this.registry.set("trapPos2", data.pre_data.trapPos2);
        this.registry.set("trapValue", data.pre_data.trapValue);
        this.registry.set("trapValue2", data.pre_data.trapValue2);
        this.registry.set("round2RewardPos", data.pre_data.round2RewardPos);
        this.registry.set("round2RewardValue", data.pre_data.round2RewardValue);
        this.registry.set("round5RewardPos", data.pre_data.round5RewardPos);
        this.registry.set("round5RewardValue", data.pre_data.round5RewardValue);
        this.registry.set("revealedPos", data.pre_data.revealedPositions);
        this.registry.set("gridValue", data.pre_data.gridValue);
        this.registry.set(
          "playerRedClickedPos",
          data.pre_data.playerRedClickedPos
        );
        this.registry.set(
          "playerBlueClickedPos",
          data.pre_data.playerBlueClickedPos
        );
        this.registry.set("isHeads", data.pre_data.isHeads);
      }

      startGame();
    });
    const startGame = () => {
      const Bg = this.add.image(200, 400, "battlebg");
      Bg.setDisplaySize(this.cameras.main.width, this.cameras.main.height);
      const BattleBanner = this.add.image(200, 20, "battlebanner");
      BattleBanner.setDisplaySize(this.cameras.main.width, 120);
      this.add
        .text(200, 30, "Round 1", {
          fontSize: "24px",
          fontFamily: "Space Grotesk",
          color: "#ffffff",
          align: "center",
        })
        .setOrigin(0.5, 0.5);
      const ArrowLeft = this.add.image(50, 40, "arrowleft");
      const QuestionButton = this.add.image(350, 40, "question");
      const hourlass = this.add.image(200, 120, "hourlass");
      hourlass.setScale(1.5);
      const player1 = this.add.image(100, 120, "player1");
      const player1Name = this.add
        .text(100, 150, "Mark Miles", {
          fontSize: "12px",
          fontFamily: "Space Grotesk",
          color: "#ffffff",
          align: "center",
        })
        .setOrigin(0.5, 0.5);
      const player1Score = this.add
        .text(100, 170, "0 points", {
          fontSize: "20px",
          fontFamily: "Space Grotesk",
          color: "#ffffff",
          align: "center",
        })
        .setOrigin(0.5, 0.5);
      const player2 = this.add.image(300, 120, "player2");
      const player2Name = this.add
        .text(300, 150, "Lily James", {
          fontSize: "12px",
          fontFamily: "Space Grotesk",
          color: "#ffffff",
          align: "center",
        })
        .setOrigin(0.5, 0.5);
      const player2Score = this.add
        .text(300, 170, "0 points", {
          fontSize: "20px",
          fontFamily: "Space Grotesk",
          color: "#ffffff",
          align: "center",
        })
        .setOrigin(0.5, 0.5);

      let counter = 20;
      const counterText = this.add
        .text(200, 160, `${counter}`, {
          fontSize: "32px",
          fontFamily: "Space Grotesk",
          color: "#ffffff",
          align: "center",
        })
        .setOrigin(0.5, 0.5);

      let gameStarted = false;

      this.time.addEvent({
        delay: 1000,
        callback: () => {
          if (counter > 0) {
            counter--;
            counterText.setText(`${counter}`);
          } else if (!gameStarted) {
            gameStarted = true;
            this.add
              .text(200, 210, "Game start!", {
                fontSize: "24px",
                fontFamily: "Space Grotesk",
                color: "#ffffff",
                align: "center",
              })
              .setOrigin(0.5, 0.5);
          }
        },
        loop: true,
      });

      const BattleFooter = this.add.image(
        200,
        this.cameras.main.height - 60,
        "battlebanner"
      );
      BattleFooter.setDisplaySize(this.cameras.main.width, 120);
      const buttonSpacing = 12;
      const button1 = this.add
        .image(
          this.cameras.main.width / 2 - 120 - buttonSpacing,
          this.cameras.main.height - 60,
          "abilityButton1"
        )
        .setInteractive()
        .setDisplaySize(120, 60);

      const button2 = this.add
        .image(
          this.cameras.main.width / 2,
          this.cameras.main.height - 60,
          "abilityButton2"
        )
        .setInteractive()
        .setDisplaySize(120, 60);

      const button3 = this.add
        .image(
          this.cameras.main.width / 2 + 120 + buttonSpacing,
          this.cameras.main.height - 60,
          "abilityButton3"
        )
        .setInteractive()
        .setDisplaySize(120, 60);

      button1.on("pointerdown", () => {
        console.log("Button 1 clicked!");
      });

      button2.on("pointerdown", () => {
        console.log("Button 2 clicked!");
      });

      button3.on("pointerdown", () => {
        console.log("Button 3 clicked!");
      });

      const tileSize = 60;
      const gridSize = 4;
      const startX = 92.5;
      const startY = 295;
      const spacing = 10;
      let tileIndex = 0;

      if (this.registry.get("isRedBot")) {
        const getRandomPosition = (min, max) =>
          Math.floor(Math.random() * (max - min + 1)) + min;
        let revealedPositions = [];
        let mysteryTilePos;
        let gridValue = Array.from({ length: 16 }, () =>
          getRandomPosition(2, 5)
        );
        this.registry.set("gridValue", gridValue);
        let trapPos, trapPos2;
        let round2RewardPos;
        let round5RewardPos;
        this.registry.set("playerRedClickedPos", []);
        this.registry.set("playerBlueClickedPos", []);
        let isHeads = Math.random() > 0.5;
        this.registry.set("isHeads", isHeads);

        const getRandomTrapValue = () => {
          const randomNum = Math.floor(Math.random() * 100);

          if (randomNum < 25) {
            const negativePoints = Math.floor(Math.random() * 3) - 2;
            // Random number between -2 and 0
            return { type: "NP", value: negativePoints };
          } else if (randomNum < 50) {
            const givePoints = -(Math.floor(Math.random() * 2) + 1);
            // Random number between 1 and 2
            return { type: "RGP", value: givePoints };
          } else if (randomNum < 75) {
            // 25% chance: Lose 1 random ability
            return { type: "X", value: "X" };
          } else {
            // 25% chance: Poisoned - Lose 1 point each turn
            return { type: "P", value: "P" };
          }
        };

        const getRandomRewardValue = () => {
          const randomNum = Math.floor(Math.random() * 100);

          if (randomNum < 25) {
            const highPoints = Math.floor(Math.random() * 3) + 6;
            // Random number between 6 and 8
            return { type: "HP", value: highPoints };
          } else if (randomNum < 50) {
            // 25% chance: Gain 1 Trap Protection (Persist between rounds)
            return { type: "TP", value: "TP" };
          } else if (randomNum < 75) {
            const stealPoints = Math.floor(Math.random() * 2) + 1;
            // Random number between 1 and 2
            return { type: "SP", value: `S${stealPoints}` };
          } else {
            // 25% chance: Double points next turn
            return { type: "DP", value: "x2" };
          }
        };

        const getRandomMysteryValue = () => {
          const randomNum = Math.floor(Math.random() * 100);

          if (randomNum < 10) {
            // 10% chance: No Effect
            return { type: "NE", value: 0 };
          } else if (randomNum < 40) {
            const mysteryValue = Math.floor(Math.random() * 5) - 2;
            // Random number from -2 to 2
            return { type: "M", value: mysteryValue };
          } else if (randomNum < 70) {
            // 30% chance: Random Trap
            return { type: "T", value: getRandomTrapValue() };
          } else {
            // 30% chance: Random Reward
            return { type: "R", value: getRandomRewardValue() };
          }
        };

        const getFinalValue = (reward) => {
          if (typeof reward.value === "object" && reward.value !== null) {
            return reward.value.value;
          }
          return reward.value;
        };

        while (revealedPositions.length < 2) {
          const randomPos = getRandomPosition(0, 15);
          if (!revealedPositions.includes(randomPos)) {
            revealedPositions.push(randomPos);
          }
        }
        this.registry.set("revealedPos", revealedPositions);

        do {
          mysteryTilePos = getRandomPosition(0, 15);
        } while (
          this.registry.get("revealedPos").includes(mysteryTilePos) ||
          this.registry.get("playerBlueClickedPos").includes(mysteryTilePos) ||
          this.registry.get("playerRedClickedPos").includes(mysteryTilePos) ||
          this.registry.get("round2RewardPos") === mysteryTilePos ||
          this.registry.get("round5RewardPos") === mysteryTilePos ||
          this.registry.get("trapPos") === mysteryTilePos ||
          this.registry.get("trapPos2") === mysteryTilePos
        );
        this.registry.set("mysteryPos", mysteryTilePos);

        do {
          trapPos = getRandomPosition(0, 15);
        } while (
          this.registry.get("revealedPos").includes(trapPos) ||
          this.registry.get("playerBlueClickedPos").includes(trapPos) ||
          this.registry.get("playerRedClickedPos").includes(trapPos) ||
          this.registry.get("mysteryPos") === trapPos ||
          this.registry.get("round2RewardPos") === trapPos ||
          this.registry.get("round5RewardPos") === trapPos ||
          this.registry.get("trapPos2") === trapPos
        );
        this.registry.set("trapPos", trapPos);

        do {
          trapPos2 = getRandomPosition(0, 15);
        } while (
          trapPos2 === trapPos ||
          this.registry.get("revealedPos").includes(trapPos2) ||
          this.registry.get("playerBlueClickedPos").includes(trapPos2) ||
          this.registry.get("playerRedClickedPos").includes(trapPos2) ||
          this.registry.get("mysteryPos") === trapPos2 ||
          this.registry.get("round2RewardPos") === trapPos2 ||
          this.registry.get("round5RewardPos") === trapPos2 ||
          this.registry.get("trapPos") === trapPos2
        );
        this.registry.set("trapPos2", trapPos2);

        do {
          round2RewardPos = getRandomPosition(0, 15);
        } while (
          this.registry.get("revealedPos").includes(round2RewardPos) ||
          this.registry.get("playerBlueClickedPos").includes(round2RewardPos) ||
          this.registry.get("playerRedClickedPos").includes(round2RewardPos) ||
          this.registry.get("mysteryPos") === round2RewardPos ||
          this.registry.get("round5RewardPos") === round2RewardPos ||
          this.registry.get("trapPos") === round2RewardPos ||
          this.registry.get("trapPos2") === round2RewardPos
        );
        this.registry.set("round2RewardPos", round2RewardPos);

        do {
          round5RewardPos = getRandomPosition(0, 15);
        } while (
          this.registry.get("revealedPos").includes(round5RewardPos) ||
          this.registry.get("playerBlueClickedPos").includes(round5RewardPos) ||
          this.registry.get("playerRedClickedPos").includes(round5RewardPos) ||
          this.registry.get("mysteryPos") === round5RewardPos ||
          this.registry.get("round2RewardPos") === round5RewardPos ||
          this.registry.get("trapPos") === round5RewardPos ||
          this.registry.get("trapPos2") === round5RewardPos
        );
        this.registry.set("round5RewardPos", round5RewardPos);

        let round2RewardValue = getFinalValue(getRandomRewardValue());
        let round5RewardValue = getRandomRewardValue();
        let mysteryValue = getFinalValue(getRandomMysteryValue());
        // 2 traps for round 1
        let trapValue = getFinalValue(getRandomTrapValue());
        let trapValue2 = getFinalValue(getRandomTrapValue());
        // 1 reward tile for round 2
        this.registry.set("round2RewardValue", round2RewardValue);
        // 1 reward tile for round 5
        this.registry.set("round5RewardValue", round5RewardValue);
        this.registry.set("mysteryValue", mysteryValue);
        // 2 traps for round 1
        this.registry.set("trapValue", trapValue);
        this.registry.set("trapValue2", trapValue2);

        console.log("==>trapPos", trapPos);
        console.log("==>trapPos2", trapPos2);
        console.log("==>round2RewardPos", round2RewardPos);
        console.log("==>round5RewardPos", round5RewardPos);
      }

      for (let row = 0; row < gridSize; row++) {
        for (let col = 0; col < gridSize; col++) {
          const x = startX + col * (tileSize + spacing);
          const y = startY + row * (tileSize + spacing);

          if (this.registry.get("revealedPos").includes(tileIndex)) {
            this.add.image(x, y, "unreveal").setDisplaySize(tileSize, tileSize);

            this.add
              .text(x, y, this.registry.get("gridValue")[tileIndex], {
                fontSize: "24px",
                fontFamily: "Space Grotesk",
                color: "#ffffff",
                align: "center",
                fontWeight: "bold",
              })
              .setOrigin(0.5, 0.5);
          } else if (tileIndex === this.registry.get("mysteryPos")) {
            this.add
              .image(x, y, "roundmystery")
              .setDisplaySize(tileSize, tileSize);
          } else {
            this.add.image(x, y, "unreveal").setDisplaySize(tileSize, tileSize);
          }
          tileIndex++;
        }
      }

      const centerX = this.cameras.main.width / 2;
      const centerY = this.cameras.main.height / 2;
      const coin = this.add.sprite(centerX, centerY, "coinhead");

      const throwCoin = () => {
        // coin.setScale(0.5);
        coin.setY(centerY);
        this.tweens.add({
          targets: coin,
          scale: 0,
          angle: 360,
          y: centerY - 180,
          duration: 1500,
          delay: 1000,
          ease: "Cubic.easeOut",
          onComplete: () => {
            coin.setTexture(
              this.registry.get("isHeads") ? "coinhead" : "cointail"
            );
            this.tweens.add({
              targets: coin,
              scale: 1,
              y: centerY,
              angle: 0,
              duration: 500,
              ease: "Cubic.easeIn",
            });
          },
        });
      };
      throwCoin();
      this.game.config.firstPlayer = this.registry.get("isHeads")
        ? "blue"
        : "red";
      this.time.delayedCall(3000, () => {
        this.add
          .text(
            200,
            210,
            this.registry.get("isHeads")
              ? "You flipped Heads!"
              : "You flipped Tails!",
            {
              fontSize: "24px",
              fontFamily: "Space Grotesk",
              color: "#ffffff",
              align: "center",
            }
          )
          .setOrigin(0.5, 0.5);
      });
      this.time.delayedCall(4500, () => {
        coin.destroy();

        this.anims.create({
          key: "startGameAnim",
          frames: this.anims.generateFrameNumbers("start-game", {
            start: 0,
            end: 59,
          }),
          frameRate: 30,
          repeat: -1,
        });
        const homeGif = this.add
          .sprite(200, 400, "start-game")
          .play("startGameAnim");
        homeGif.setScale(0.43);

        const matchingText = this.add
          .text(200, 380, "Round 1", {
            fontSize: "28px",
            fontFamily: "Space Grotesk",
            color: "#ffffff",
            align: "center",
          })
          .setOrigin(0.5, 0.5);
        this.add
          .text(
            200,
            430,
            "2 tiles have been revealed.\n1 mystery tile has been added to the Grid.\nThere are 2 hidden traps. Beware!",
            {
              fontSize: "20px",
              fontFamily: "Space Grotesk",
              color: "#ffffff",
              align: "center",
            }
          )
          .setOrigin(0.5, 0.5);

        this.add
          .text(
            200,
            54,
            this.game.config.firstPlayer === "blue"
              ? "Mark's Turn"
              : "Lily’s Turn",
            {
              fontSize: "18px",
              fontFamily: "Space Grotesk",
              color: "#ffffff",
              align: "center",
            }
          )
          .setOrigin(0.5, 0.5);

        // this.add
        //   .text(200, 210, "It's your turn!", {
        //     fontSize: "24px",
        //     fontFamily: "Space Grotesk",
        //     color: "#ffffff",
        //     align: "center",
        //   })
        //   .setOrigin(0.5, 0.5);

        this.time.delayedCall(2000, () => {
          this.registry.set("playerBlueScore", 0);
          this.registry.set("playerRedScore", 0);
          this.scene.start("Round1");
        });
      });
    };
  },

  update: function () {},
};

export default StartGame;
