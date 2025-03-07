import socket from "../socket";

const Round5 = {
  key: "Round5",
  preload: function () {
    const assets = [
      "roundmystery",
      "roundreward",
      "roundtrap",
    ];
    assets.forEach((asset) => this.load.image(asset, `${asset}.png`));
  },
  create: function () {
    let isRedBot = this.registry.get("isRedBot");

    if (isRedBot) {
      let round5RewardPos;
      let round5RewardValue;

      const getRandomPosition = (min, max) =>
        Math.floor(Math.random() * (max - min + 1)) + min;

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
          return { type: "SP", value: stealPoints };
        } else {
          // 25% chance: Double points next turn
          return { type: "DP", value: "x2" };
        }
      };

      do {
        round5RewardPos = getRandomPosition(0, 15);
      } while (
        this.registry.get("revealedPos").includes(round5RewardPos) ||
        this.registry.get("playerBlueClickedPos").includes(round5RewardPos) ||
        this.registry.get("playerRedClickedPos").includes(round5RewardPos) ||
        this.registry.get("round2RewardPos") === round5RewardPos ||
        this.registry.get("mysteryPos") === round5RewardPos ||
        this.registry.get("trapPos") === round5RewardPos ||
        this.registry.get("trapPos2") === round5RewardPos
      );

      this.registry.set("round5RewardPos", round5RewardPos);

      round5RewardValue = getRandomRewardValue();
      this.registry.set("round5RewardPos", round5RewardPos);
      this.registry.set("round5RewardValue", round5RewardValue);
    }

    else {
      socket.emit("round5", {
        text: "round5!!!", round4Data: {
          revealedPositions: this.registry.get("revealedPos"),
          playerBlueClickedPos: this.registry.get("playerBlueClickedPos"),
          playerRedClickedPos: this.registry.get("playerRedClickedPos"),
          round2RewardPos: this.registry.get("round2RewardPos"),
          mysteryTilePos: this.registry.get("mysteryPos"),
          trapPos: this.registry.get("trapPos"),
          trapPos2: this.registry.get("trapPos2")
        }
      });

      socket.once("round5", (round5Data) => {
        this.registry.set("round5RewardPos", round5Data.round5Data.round5RewardPos);
        this.registry.set("round5RewardValue", round5Data.round5Data.round5RewardValue);
        startRound();
      })
    }
    const startRound = () => {
      let currentPlayer = this.game.config.firstPlayer === "red" ? "blue" : "red";
      let point1 = this.registry.get("playerBlueScore") || 0;
      let point2 = this.registry.get("playerRedScore") || 0;
      const Bg = this.add.image(
        200,
        400,
        currentPlayer === "blue" ? "battlebluebg" : "battleredbg"
      );
      Bg.setDisplaySize(this.cameras.main.width, this.cameras.main.height);
      const BattleBanner = this.add.image(200, 20, "battlebanner");
      BattleBanner.setDisplaySize(this.cameras.main.width, 120);
      this.add
        .text(200, 30, "Round 5", {
          fontSize: "24px",
          fontFamily: "Space Grotesk",
          color: "#ffffff",
          align: "center",
        })
        .setOrigin(0.5, 0.5);
      const stateText = this.add
        .text(200, 54, currentPlayer === "blue" ? "Mark's Turn" : "Lily’s Turn", {
          fontSize: "18px",
          fontFamily: "Space Grotesk",
          color: "#ffffff",
          align: "center",
        })
        .setOrigin(0.5, 0.5);

      const turnText = this.add
        .text(200, 220, "", {
          fontSize: "18px",
          fontFamily: "Space Grotesk",
          color: "#ffffff",
          align: "center",
        })
        .setOrigin(0.5, 0.5);

      if (isRedBot && currentPlayer === "blue") {
        turnText.setText("It's your turn!");
      }
      else if (isRedBot && currentPlayer === "red") {
        turnText.setText("It's your opponent's turn!");
      }
      else if (!isRedBot && this.registry.get("firstPlayerID") !== socket.id) {
        turnText.setText("It's your turn!");
      }
      else if (!isRedBot && this.registry.get("firstPlayerID") === socket.id) {
        turnText.setText("It's your opponent's turn!");
      }

      const beforeButton = this.add.image(50, 40, "arrowleft");
      beforeButton.setInteractive();
      beforeButton.on("pointerdown", () => {
        this.scene.stop("Round5");
        this.scene.stop("BattleFooter");
        this.scene.stop("RoundLoading");
        this.scene.start("DepositedCard");
      });
      const QuestionButton = this.add.image(350, 40, "question");
      const hourlass = this.add.image(200, 120, "hourlass");
      hourlass.setScale(1.8);
      this.tweens.add({
        targets: hourlass,
        angle: 180,
        duration: 500,
        ease: "Linear",
        repeat: -1,
        repeatDelay: 500,
      });

      const caretArrow = this.add.image(
        currentPlayer === "blue" ? 170 : 230,
        140,
        currentPlayer === "blue" ? "caretleft" : "caretright"
      );
      const player1 = this.add.image(100, 120, "player1");
      const player1Name = this.add
        .text(100, 150, "Mark Miles", {
          fontSize: "12px",
          fontFamily: "Space Grotesk",
          color: "#ffffff",
          align: "center",
        })
        .setOrigin(0.5, 0.5)
        .setShadow(0, 0, null, 0);

      const player1Score = this.add
        .text(100, 170, `${point1} points`, {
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
        .setOrigin(0.5, 0.5)
        .setShadow(0, 0, null, 0);
      const player2Score = this.add
        .text(300, 170, `${point2} points`, {
          fontSize: "20px",
          fontFamily: "Space Grotesk",
          color: "#ffffff",
          align: "center",
        })
        .setOrigin(0.5, 0.5)
        .setShadow(0, 0, null, 0);

      if (currentPlayer === "blue") {
        player1Score.setShadow(2, 2, '#23CD75', 10);
        player1Name.setShadow(2, 2, '#23CD75', 10);
        player2Score.setShadow(0, 0, null, 0);
        player2Name.setShadow(0, 0, null, 0);
      }
      else {
        player2Score.setShadow(2, 2, '#23CD75', 10);
        player2Name.setShadow(2, 2, '#23CD75', 10);
        player1Score.setShadow(0, 0, null, 0);
        player1Name.setShadow(0, 0, null, 0);
      }

      const poisonedRedBadge = this.add.image(315, 135, "PoisonedBadge").setVisible(false);
      const poisonedBlueBadge = this.add.image(115, 135, "PoisonedBadge").setVisible(false);
      if (this.registry.get("poisoned").poisoned && this.registry.get("poisoned").currentRound + 1 >= this.registry.get("currentRound") + 1) {
        this.registry.get("poisoned").currentPlayer == "red" ? poisonedRedBadge.setVisible(true) : poisonedRedBadge.setVisible(false);
        this.registry.get("poisoned").currentPlayer == "blue" ? poisonedBlueBadge.setVisible(true) : poisonedBlueBadge.setVisible(false);
      }
      else {
        this.registry.set("poisoned", {
          poisoned: false,
          currentPlayer: null,
          currentRound: null
        });
      }

      let counter = this.registry.get("addTimeEnable") ? 25 : 20;
      let counterText;
      let lastTime = Date.now();

      const startCounterTimer = () => {
        this.counterTimer = this.time.addEvent({
          delay: 1000,
          callback: () => {
            if (counter > 0) {
              counter--;
              counterText.setText(`${counter}`);
            } else {
              nonPlay();
              counter = 21;
            }
          },
          loop: true,
        });
      };

      document.addEventListener("visibilitychange", () => {
        if (document.visibilityState === "hidden") {
          lastTime = Date.now();
        } else if (document.visibilityState === "visible") {
          const currentTime = Date.now();
          const elapsed = Math.floor((currentTime - lastTime) / 1000);
          counter = Math.max(0, counter - elapsed);
          counterText.setText(`${counter}`);
        }
      });

      counterText = this.add.text(200, 160, `${counter}`, {
        fontSize: "32px",
        fontFamily: "Space Grotesk",
        color: "#ffffff",
        align: "center",
      }).setOrigin(0.5, 0.5);

      startCounterTimer.call(this);

      const tileSize = 60;
      const gridSize = 4;
      const startX = 92.5;
      const startY = 295;
      const spacing = 10;
      const clickLimit = 2;
      let totalClicked = 0;

      const tilesGroup = this.add.group();

      const isLockedFunc = (playerPos, allRevealedPos) => {
        const gridSize = 4;
        let row, col;
        let isLocked = true;
        playerPos.forEach((value) => {
          row = Math.floor(value / gridSize);
          col = value % gridSize;

          for (let j = -1; j <= 1; j++) {
            for (let i = -1; i <= 1; i++) {
              if (i == 0 && j == 0) continue;
              if (row + i > 3) continue;
              if (col + j > 3) continue;
              if (row + i < 0) continue;
              if (col + j < 0) continue;
              let val = (row + i) * 4 + (col + j);

              const isExist = allRevealedPos.includes(val);

              if (!isExist) {
                isLocked = false;
                break;
              }
            }
          }
        });

        return isLocked;
      };

      let botClicked = false;
      // PvP mode
      let whichPlayer = "none";
      if (this.registry.get("firstPlayerID") === this.registry.get("player1ID")) {
        whichPlayer = "player1";
      } else if (this.registry.get("firstPlayerID") === this.registry.get("player2ID")) {
        whichPlayer = "player2";
      }
      // Vs Bot mode
      let isBotInteractionAllowed = false;

      const isAdjacent = (lastPos, newPos) => {
        const lastRow = Math.floor(lastPos / gridSize);
        const lastCol = lastPos % gridSize;
        const newRow = Math.floor(newPos / gridSize);
        const newCol = newPos % gridSize;

        const rowDiff = Math.abs(lastRow - newRow);
        const colDiff = Math.abs(lastCol - newCol);
        return rowDiff <= 1 && colDiff <= 1;
      };

      const getAvailableTiles = () => {
        let lastPosition =
          currentPlayer === "blue"
            ? this.registry.get("playerBlueClickedPos").length > 0
              ? this.registry.get("playerBlueClickedPos").slice(-1)[0]
              : undefined
            : this.registry.get("playerRedClickedPos").length > 0
              ? this.registry.get("playerRedClickedPos").slice(-1)[0]
              : undefined;
        const allClickedPositions = [
          ...(this.registry.get("playerBlueClickedPos") || []),
          ...(this.registry.get("playerRedClickedPos") || []),
        ];
        const availableTiles = [];

        for (let i = 0; i < gridSize * gridSize; i++) {
          if (
            !allClickedPositions.includes(i) &&
            (lastPosition === undefined || isAdjacent(lastPosition, i))
          ) {
            availableTiles.push(i);
          }
        }
        return availableTiles;
      };

      const botPlay = () => {
        const availableTiles = getAvailableTiles();
        const botChoice = Phaser.Utils.Array.GetRandom(availableTiles);
        if (botChoice === null) return;
        isBotInteractionAllowed = true;

        if (currentPlayer === "red") {
          this.registry.get("playerRedClickedPos").push(botChoice);
        }
        else this.registry.get("playerBlueClickedPos").push(botChoice);

        counter = 21;

        let tempText = '';
        let anouncerText = '';
        let anouncerValue = null;

        if (botChoice === this.registry.get("mysteryPos")) {
          if (isRedBot && currentPlayer === "red") tempText = "Your opponent selected a mystery tile";
          else tempText = "You selected a mystery tile";

          if (typeof this.registry.get("mysteryValue").value === "object" && this.registry.get("mysteryValue").value !== null) {
            if (this.registry.get("mysteryValue").value.type === "NP") {
              anouncerText = `Trap: ${this.registry.get("mysteryValue").value.value} points`;
              anouncerValue = Number(this.registry.get("mysteryValue").value.value);
              let updatedGridValue = [...this.registry.get("gridValue")];
              updatedGridValue[botChoice] = anouncerValue;
              this.registry.set("gridValue", updatedGridValue);
            }
            else if (this.registry.get("mysteryValue").value.type === "RGP") {
              anouncerText = `Lose ${this.registry.get("mysteryValue").value.value} points to opponent`;
              anouncerValue = Number(this.registry.get("mysteryValue").value.value);
              let updatedGridValue = [...this.registry.get("gridValue")];
              updatedGridValue[botChoice] = anouncerValue;
              this.registry.set("gridValue", updatedGridValue);

              let currentRedScore = this.registry.get("playerRedScore");
              let currentBlueScore = this.registry.get("playerBlueScore");
              if (currentPlayer === "red") {
                this.registry.set("playerBlueScore", currentBlueScore - anouncerValue);
              }
              else {
                this.registry.set("playerRedScore", currentRedScore - anouncerValue);
              }
            }
            else if (this.registry.get("mysteryValue").value.type === "X") {
              anouncerText = "Lose random ability";
            }
            else if (this.registry.get("mysteryValue").value.type === "P") {
              anouncerText = "Poisoned for each turn";
              this.registry.set("poisoned", {
                currentRound: 5,
                currentPlayer: currentPlayer,
                poisoned: true
              });
              let currentRedScore = this.registry.get("playerRedScore");
              let currentBlueScore = this.registry.get("playerBlueScore");
              if (currentPlayer === "red") {
                this.registry.set("playerRedScore", currentRedScore - 1);
                poisonedRedBadge.setVisible(true);
              } else {
                this.registry.set("playerBlueScore", currentBlueScore - 1);
                poisonedBlueBadge.setVisible(true);
              }
            }
            else if (this.registry.get("mysteryValue").value.type === "HP") {
              anouncerText = `High Points: ${this.registry.get("mysteryValue").value.value} points`;
              anouncerValue = Number(this.registry.get("mysteryValue").value.value);
              let updatedGridValue = [...this.registry.get("gridValue")];
              updatedGridValue[botChoice] = anouncerValue;
              this.registry.set("gridValue", updatedGridValue);
            }
            else if (this.registry.get("mysteryValue").value.type === "TP") {
              anouncerText = "Gain 1 trap protection";
            }

            else if (this.registry.get("mysteryValue").value.type === "SP") {
              anouncerText = `Steal points: ${this.registry.get("mysteryValue").value.value} points`;
              anouncerValue = Number(this.registry.get("mysteryValue").value.value);
              let currentRedScore = this.registry.get("playerRedScore");
              let currentBlueScore = this.registry.get("playerBlueScore");
              if (currentPlayer === "red") {
                this.registry.set("playerBlueScore", currentBlueScore - anouncerValue);
              }
              else {
                this.registry.set("playerRedScore", currentRedScore - anouncerValue);
              }
            }
            else if (this.registry.get("mysteryValue").value.type === "DP") {
              anouncerText = "x2 points next turn";
              this.registry.set("doubled", {
                currentRound: 5,
                currentPlayer: currentPlayer,
                enable: true
              });
            }
          }
          else {
            if (this.registry.get("mysteryValue").type === "NE") {
              anouncerText = "No Effect";
              anouncerValue = Number(this.registry.get("mysteryValue").value);
              let updatedGridValue = [...this.registry.get("gridValue")];
              updatedGridValue[botChoice] = anouncerValue;
              this.registry.set("gridValue", updatedGridValue);
            }
            else if (this.registry.get("mysteryValue").type === "M") {
              anouncerText = `Mystery: ${this.registry.get("mysteryValue").value} points`;
              anouncerValue = Number(this.registry.get("mysteryValue").value);
              let updatedGridValue = [...this.registry.get("gridValue")];
              updatedGridValue[botChoice] = anouncerValue;
              this.registry.set("gridValue", updatedGridValue);
            }
          }
        }

        else if (this.registry.get("revealedPos").includes(botChoice)) {
          console.log("Revealed tile clicked!");
          if (isRedBot && currentPlayer === "red") tempText = "Your opponent selected a revealed tile";
          else tempText = "You selected a revealed tile";
          anouncerText = `Revealed tile: ${this.registry.get("gridValue")[botChoice]} points`;
        }

        else if (botChoice === this.registry.get("trapPos")) {
          console.log("Clicked trap tile");
          if (isRedBot && currentPlayer === "red") tempText = "Your opponent selected a trap tile";
          else tempText = "You selected a trap tile";

          if (this.registry.get("trapValue").type === "NP") {
            anouncerText = `Trap: ${this.registry.get("trapValue").value} points`;
            anouncerValue = Number(this.registry.get("trapValue").value);
            let updatedGridValue = [...this.registry.get("gridValue")];
            updatedGridValue[botChoice] = anouncerValue;
            this.registry.set("gridValue", updatedGridValue);
          }
          else if (this.registry.get("trapValue").type === "RGP") {
            anouncerText = `Random number: ${this.registry.get("trapValue").value} points`;
            anouncerValue = Number(this.registry.get("trapValue").value);
            let updatedGridValue = [...this.registry.get("gridValue")];
            updatedGridValue[botChoice] = anouncerValue;
            this.registry.set("gridValue", updatedGridValue);
            if (currentPlayer === "red") {
              let currentRedScore = this.registry.get("playerRedScore");
              let currentBlueScore = this.registry.get("playerBlueScore");
              this.registry.set("playerRedScore", currentRedScore + this.registry.get("mysteryValue").value.value);
              this.registry.set("playerBlueScore", currentBlueScore - this.registry.get("mysteryValue").value.value);
            }
            else {
              let currentRedScore = this.registry.get("playerRedScore");
              let currentBlueScore = this.registry.get("playerBlueScore");
              this.registry.set("playerRedScore", currentRedScore - this.registry.get("mysteryValue").value.value);
              this.registry.set("playerBlueScore", currentBlueScore + this.registry.get("mysteryValue").value.value);
            }
          }
          else if (this.registry.get("trapValue").type === "X") {
            anouncerText = "Lose random ability";
          }
          else if (this.registry.get("trapValue").type === "P") {
            anouncerText = "Poisoned for each turn";
            this.registry.set("poisoned", {
              poisoned: true,
              currentPlayer: currentPlayer,
              currentRound: 5
            });
            let currentRedScore = this.registry.get("playerRedScore");
            let currentBlueScore = this.registry.get("playerBlueScore");
            if (currentPlayer === "red") {
              this.registry.set("playerRedScore", currentRedScore - 1);
              poisonedRedBadge.setVisible(true);
            } else {
              this.registry.set("playerBlueScore", currentBlueScore - 1);
              poisonedBlueBadge.setVisible(true);
            }
          }
        }

        else if (botChoice === this.registry.get("trapPos2")) {
          console.log("Clicked trap tile2");

          if (isRedBot && currentPlayer === "red") tempText = "Your opponent selected a trap tile";
          else tempText = "You selected a trap tile";

          if (this.registry.get("trapValue2").type === "NP") {
            anouncerText = `Trap: ${this.registry.get("trapValue2").value} points`;
            anouncerValue = Number(this.registry.get("trapValue2").value);
            let updatedGridValue = [...this.registry.get("gridValue")];
            updatedGridValue[botChoice] = anouncerValue;
            this.registry.set("gridValue", updatedGridValue);
          }
          else if (this.registry.get("trapValue2").type === "RGP") {
            anouncerText = `Random number: ${this.registry.get("trapValue2").value} points`;
            anouncerValue = Number(this.registry.get("trapValue2").value);
            let updatedGridValue = [...this.registry.get("gridValue")];
            updatedGridValue[botChoice] = anouncerValue;
            this.registry.set("gridValue", updatedGridValue);

            let currentRedScore = this.registry.get("playerRedScore");
            let currentBlueScore = this.registry.get("playerBlueScore");

            if (currentPlayer === "red") {
              this.registry.set("playerRedScore", currentRedScore + this.registry.get("mysteryValue").value.value);
              this.registry.set("playerBlueScore", currentBlueScore - this.registry.get("mysteryValue").value.value);
            }
            else {
              this.registry.set("playerRedScore", currentRedScore - this.registry.get("mysteryValue").value.value);
              this.registry.set("playerBlueScore", currentBlueScore + this.registry.get("mysteryValue").value.value);
            }
          }
          else if (this.registry.get("trapValue2").type === "X") {
            anouncerText = "Lose random ability";
          }
          else if (this.registry.get("trapValue2").type === "P") {
            anouncerText = "Poisoned for each turn";
            this.registry.set("poisoned", {
              poisoned: true,
              currentPlayer: currentPlayer,
              currentRound: 5
            });
            let currentRedScore = this.registry.get("playerRedScore");
            let currentBlueScore = this.registry.get("playerBlueScore");
            if (currentPlayer === "red") {
              this.registry.set("playerRedScore", currentRedScore - 1);
              poisonedRedBadge.setVisible(true);
            } else {
              this.registry.set("playerBlueScore", currentBlueScore - 1);
              poisonedBlueBadge.setVisible(true);
            }
          }
        }

        else if (botChoice === this.registry.get("round2RewardPos")) {
          console.log("round2Reward tile clicked");
          if (isRedBot && currentPlayer === "red") tempText = "Your opponent selected a reward tile";
          else tempText = "You selected a reward tile";

          if (this.registry.get("round2RewardValue").type === "HP") {
            anouncerText = `High Points: ${this.registry.get("round2RewardValue").value} points`;
            anouncerValue = Number(this.registry.get("round2RewardValue").value);
            let updatedGridValue = [...this.registry.get("gridValue")];
            updatedGridValue[botChoice] = anouncerValue;
            this.registry.set("gridValue", updatedGridValue);
          }

          else if (this.registry.get("round2RewardValue").type === "TP") {
            anouncerText = "Gain 1 trap protection";
          }
          else if (this.registry.get("round2RewardValue").type === "SP") {
            anouncerText = `Steal Points: ${this.registry.get("round2RewardValue").value} points`;
            anouncerValue = Number(this.registry.get("round2RewardValue").value);
            let currentRedScore = this.registry.get("playerRedScore");
            let currentBlueScore = this.registry.get("playerBlueScore");
            if (currentPlayer === "red") {
              this.registry.set("playerBlueScore", currentBlueScore - anouncerValue);
            }
            else {
              this.registry.set("playerRedScore", currentRedScore - anouncerValue);
            }
          }

          else if (this.registry.get("round2RewardValue").type === "DP") {
            anouncerText = "x2 points next turn";
            this.registry.set("doubled", {
              currentRound: 5,
              currentPlayer: currentPlayer,
              enable: true
            });
          }
        }

        else if (botChoice === this.registry.get("round5RewardPos")) {
          console.log("round5Reward tile clicked");
          if (isRedBot && currentPlayer === "red") tempText = "Your opponent selected a reward tile";
          else tempText = "You selected a reward tile";

          if (this.registry.get("round5RewardValue").type === "HP") {
            anouncerText = `High Points: ${this.registry.get("round5RewardValue").value} points`;
            anouncerValue = Number(this.registry.get("round5RewardValue").value);
            let updatedGridValue = [...this.registry.get("gridValue")];
            updatedGridValue[botChoice] = anouncerValue;
            this.registry.set("gridValue", updatedGridValue);
          }

          else if (this.registry.get("round5RewardValue").type === "TP") {
            anouncerText = "Gain 1 trap protection";
          }
          else if (this.registry.get("round5RewardValue").type === "SP") {
            anouncerText = `Steal Points: ${this.registry.get("round5RewardValue").value} points`;
            anouncerValue = Number(this.registry.get("round5RewardValue").value);
            let currentRedScore = this.registry.get("playerRedScore");
            let currentBlueScore = this.registry.get("playerBlueScore");
            if (currentPlayer === "red") {
              this.registry.set("playerBlueScore", currentBlueScore - anouncerValue);
            }
            else {
              this.registry.set("playerRedScore", currentRedScore - anouncerValue);
            }
          }

          else if (this.registry.get("round5RewardValue").type === "DP") {
            anouncerText = "x2 points next turn";
            this.registry.set("doubled", {
              currentRound: 5,
              currentPlayer: currentPlayer,
              enable: true
            });
          }
        }

        else {
          console.log("Unrevealed tile clicked!");
          if (isRedBot && currentPlayer === "red") anouncerText = `Your opponent gained ${this.registry.get("gridValue")[botChoice]} points`;
          else anouncerText = `You gained ${this.registry.get("gridValue")[botChoice]} points`;
          tempText = '';
        }

        turnText.setText(tempText + "\n" + anouncerText);

        if (this.registry.get("playerBlueClickedPos").length >= 5) {
          totalClicked = 2;
          if (totalClicked == clickLimit) {
            tilesGroup.children.iterate((tile) => {
              tile.disableInteractive();
            });

            const allRevealedPos = [
              ...this.registry.get("playerRedClickedPos"),
              ...this.registry.get("playerBlueClickedPos"),
            ];
            const isRedLocked = isLockedFunc(
              this.registry.get("playerRedClickedPos").slice(-1),
              allRevealedPos
            );
            const isBlueLocked = isLockedFunc(
              this.registry.get("playerBlueClickedPos").slice(-1),
              allRevealedPos
            );

            if (isRedLocked || isBlueLocked) {
              this.time.delayedCall(2000, () => {
                socket.off("update_game_state");
                stateText.setText("Ending...");
                this.registry.set("currentRound", 5);
                this.scene.launch("GridLocked");
              });
            } else {
              this.time.delayedCall(2000, () => {
                socket.off("update_game_state");
                stateText.setText("Ending...");
                this.registry.set("currentRound", 5);
                this.scene.launch("RoundLoading");
              });
            }
          }
        }
        else totalClicked++;

        let currentScore = this.registry.get("playerRedScore");
        this.registry.set("playerRedScore", currentScore + this.registry.get("gridValue")[botChoice]);
        player2Score.setText(this.registry.get("playerRedScore") + " points");

        if (currentPlayer === "blue" && totalClicked !== clickLimit) {
          player2Score.setShadow(2, 2, '#23CD75', 10);
          player2Name.setShadow(2, 2, '#23CD75', 10);
          player1Score.setShadow(0, 0, null, 0);
          player1Name.setShadow(0, 0, null, 0);
          turnText.setText(`You gained ${this.registry.get("gridValue")[botChoice]} points`);
          caretArrow.setPosition(230, 140);
          caretArrow.setTexture("caretright");
          Bg.setTexture("battleredbg");
        }
        else if (currentPlayer === "red" && totalClicked !== clickLimit) {
          player1Score.setShadow(2, 2, '#23CD75', 10);
          player1Name.setShadow(2, 2, '#23CD75', 10);
          player2Score.setShadow(0, 0, null, 0);
          player2Name.setShadow(0, 0, null, 0);
          turnText.setText(`Your opponent gained ${this.registry.get("gridValue")[botChoice]} points`);
          caretArrow.setPosition(170, 140);
          caretArrow.setTexture("caretleft");
          Bg.setTexture("battlebluebg");
        }

        isBotInteractionAllowed = false;
        botClicked = true;

        currentPlayer = "blue";

        updateTiles();
      };

      if (isRedBot && currentPlayer === "red" && !botClicked) {
        whichPlayer = "none";
        this.time.delayedCall(2000, () => {
          botPlay();
          whichPlayer = "player1";
        });
      }


      const nonPlay = () => {
        const availableTiles = getAvailableTiles();
        const botChoice = Phaser.Utils.Array.GetRandom(availableTiles);
        totalClicked++;

        this.registry.set("playerBlueScore", this.registry.get("playerBlueScore") + this.registry.get("gridValue")[botChoice]);
        player1Score.setText(this.registry.get("playerBlueScore") + " points");
        this.registry.get(currentPlayer === "red" ? "playerRedClickedPos" : "playerBlueClickedPos").push(botChoice);
        currentPlayer = currentPlayer === "red" ? 'blue' : 'red';

        if (currentPlayer === "blue" && totalClicked !== clickLimit) {
          player1Score.setShadow(2, 2, '#23CD75', 10);
          player1Name.setShadow(2, 2, '#23CD75', 10);
          player2Score.setShadow(0, 0, null, 0);
          player2Name.setShadow(0, 0, null, 0);
          turnText.setText(`Your opponent gained ${this.registry.get("gridValue")[botChoice]} points`);
          caretArrow.setPosition(170, 140);
          caretArrow.setTexture("caretleft");
          Bg.setTexture("battlebluebg");
        }
        else if (currentPlayer === "red" && totalClicked !== clickLimit) {
          player2Score.setShadow(2, 2, '#23CD75', 10);
          player2Name.setShadow(2, 2, '#23CD75', 10);
          player1Score.setShadow(0, 0, null, 0);
          player1Name.setShadow(0, 0, null, 0);
          turnText.setText(`You gained ${this.registry.get("gridValue")[botChoice]} points`);
          caretArrow.setPosition(230, 140);
          caretArrow.setTexture("caretright");
          Bg.setTexture("battleredbg");
        }
        else if (currentPlayer === "red" && totalClicked === clickLimit) {
          turnText.setText(`You gained ${this.registry.get("gridValue")[botChoice]} points`);
        }
        else if (currentPlayer === "blue" && totalClicked === clickLimit) {
          turnText.setText(`You gained ${this.registry.get("gridValue")[botChoice]} points`);
        }

        updateTiles();

        if (this.registry.get("isRedBot") && totalClicked != clickLimit) {
          counter = 21;
          this.time.delayedCall(3000, () => {
            botPlay();
          });
        }
        if (this.game.config.firstPlayer !== 'red') {
          tilesGroup.children.iterate((tile) => {
            tile.disableInteractive();
          });

          const allRevealedPos = [
            ...this.registry.get("playerRedClickedPos"),
            ...this.registry.get("playerBlueClickedPos"),
          ];
          const isRedLocked = isLockedFunc(
            this.registry.get("playerRedClickedPos").slice(-1),
            allRevealedPos
          );
          const isBlueLocked = isLockedFunc(
            this.registry.get("playerBlueClickedPos").slice(-1),
            allRevealedPos
          );

          if (isRedLocked || isBlueLocked) {
            this.time.delayedCall(2000, () => {
              stateText.setText("Ending...");
              this.registry.set("currentRound", 5);
              this.scene.launch("GridLocked");
            });
          } else {
            this.time.delayedCall(2000, () => {
              stateText.setText("Ending...");
              this.registry.set("currentRound", 5);
              this.scene.launch("RoundLoading");
            });
          }
        }
      };

      const initialTileRender = () => {
        let tileIndex = 0;
        for (let row = 0; row < gridSize; row++) {
          for (let col = 0; col < gridSize; col++) {
            const x = startX + col * (tileSize + spacing);
            const y = startY + row * (tileSize + spacing);
            let tile;

            if (this.registry.get("revealedPos").includes(tileIndex)) {
              const isRedTile = this.registry
                .get("playerRedClickedPos")
                .includes(tileIndex);

              const isBlueTile = this.registry
                .get("playerBlueClickedPos")
                .includes(tileIndex);
              if (isRedTile) {
                tile = this.add
                  .image(x, y, "previousred")
                  .setDisplaySize(tileSize, tileSize);
              } else if (isBlueTile) {
                tile = this.add
                  .image(x, y, "previousblue")
                  .setDisplaySize(tileSize, tileSize);
              } else {
                tile = this.add
                  .image(x, y, "unreveal")
                  .setDisplaySize(tileSize, tileSize);
              }
              this.add
                .text(x, y, this.registry.get("gridValue")[tileIndex], {
                  fontSize: "24px",
                  fontFamily: "Space Grotesk",
                  color: "#ffffff",
                  align: "center",
                  fontWeight: "bold",
                })
                .setOrigin(0.5, 0.5);
            }

            else if (tileIndex === this.registry.get("mysteryPos")) {
              const isRedTile = this.registry
                .get("playerRedClickedPos")
                .includes(tileIndex);

              const isBlueTile = this.registry
                .get("playerBlueClickedPos")
                .includes(tileIndex);
              if (isRedTile) {
                tile = this.add
                  .image(x, y, "revealedRedMysteryTile")
                  .setDisplaySize(tileSize, tileSize);
                this.add
                  .text(x, y, this.registry.get("gridValue")[tileIndex], {
                    fontSize: "24px",
                    fontFamily: "Space Grotesk",
                    color: "#ffffff",
                    align: "center",
                    fontWeight: "bold",
                  })
                  .setOrigin(0.5, 0.5);
              } else if (isBlueTile) {
                tile = this.add
                  .image(x, y, "revealedBlueMysteryTile")
                  .setDisplaySize(tileSize, tileSize);
                this.add
                  .text(x, y, this.registry.get("gridValue")[tileIndex], {
                    fontSize: "24px",
                    fontFamily: "Space Grotesk",
                    color: "#ffffff",
                    align: "center",
                    fontWeight: "bold",
                  })
                  .setOrigin(0.5, 0.5);
              } else {
                tile = this.add
                  .image(x, y, "roundmystery")
                  .setDisplaySize(tileSize, tileSize);
              }
            }

            else if (tileIndex === this.registry.get("trapPos") || tileIndex === this.registry.get("trapPos2")) {
              const isRedTile = this.registry
                .get("playerRedClickedPos")
                .includes(tileIndex);

              const isBlueTile = this.registry
                .get("playerBlueClickedPos")
                .includes(tileIndex);
              if (isRedTile) {
                tile = this.add
                  .image(x, y, "revealedRedTrapTile")
                  .setDisplaySize(tileSize, tileSize);
                this.add
                  .text(x, y, this.registry.get("gridValue")[tileIndex], {
                    fontSize: "24px",
                    fontFamily: "Space Grotesk",
                    color: "#ffffff",
                    align: "center",
                    fontWeight: "bold",
                  })
                  .setOrigin(0.5, 0.5);
              } else if (isBlueTile) {
                tile = this.add
                  .image(x, y, "revealedBlueTrapTile")
                  .setDisplaySize(tileSize, tileSize);
                this.add
                  .text(x, y, this.registry.get("gridValue")[tileIndex], {
                    fontSize: "24px",
                    fontFamily: "Space Grotesk",
                    color: "#ffffff",
                    align: "center",
                    fontWeight: "bold",
                  })
                  .setOrigin(0.5, 0.5);
              } else {
                tile = this.add
                  .image(x, y, "unreveal")
                  .setDisplaySize(tileSize, tileSize);
              }
            }

            else if (tileIndex === this.registry.get("round2RewardPos")) {
              const isRedTile = this.registry
                .get("playerRedClickedPos")
                .includes(tileIndex);

              const isBlueTile = this.registry
                .get("playerBlueClickedPos")
                .includes(tileIndex);
              if (isRedTile) {
                tile = this.add
                  .image(x, y, "redRewardTile")
                  .setDisplaySize(tileSize, tileSize);
                this.add
                  .text(x, y, this.registry.get("gridValue")[tileIndex], {
                    fontSize: "24px",
                    fontFamily: "Space Grotesk",
                    color: "#ffffff",
                    align: "center",
                    fontWeight: "bold",
                  })
                  .setOrigin(0.5, 0.5);
              } else if (isBlueTile) {
                tile = this.add
                  .image(x, y, "blueRewardTile")
                  .setDisplaySize(tileSize, tileSize);
                this.add
                  .text(x, y, this.registry.get("gridValue")[tileIndex], {
                    fontSize: "24px",
                    fontFamily: "Space Grotesk",
                    color: "#ffffff",
                    align: "center",
                    fontWeight: "bold",
                  })
                  .setOrigin(0.5, 0.5);
              } else {
                tile = this.add
                  .image(x, y, "roundreward")
                  .setDisplaySize(tileSize, tileSize);
              }
            }


            else if (tileIndex === this.registry.get("round5RewardPos")) {
              const isRedTile = this.registry
                .get("playerRedClickedPos")
                .includes(tileIndex);

              const isBlueTile = this.registry
                .get("playerBlueClickedPos")
                .includes(tileIndex);
              if (isRedTile) {
                tile = this.add
                  .image(x, y, "redRewardTile")
                  .setDisplaySize(tileSize, tileSize);
                this.add
                  .text(x, y, this.registry.get("gridValue")[tileIndex], {
                    fontSize: "24px",
                    fontFamily: "Space Grotesk",
                    color: "#ffffff",
                    align: "center",
                    fontWeight: "bold",
                  })
                  .setOrigin(0.5, 0.5);
              } else if (isBlueTile) {
                tile = this.add
                  .image(x, y, "blueRewardTile")
                  .setDisplaySize(tileSize, tileSize);
                this.add
                  .text(x, y, this.registry.get("gridValue")[tileIndex], {
                    fontSize: "24px",
                    fontFamily: "Space Grotesk",
                    color: "#ffffff",
                    align: "center",
                    fontWeight: "bold",
                  })
                  .setOrigin(0.5, 0.5);
              } else {
                tile = this.add
                  .image(x, y, "roundreward")
                  .setDisplaySize(tileSize, tileSize);
              }
            }

            else if (this.registry.get("playerBlueClickedPos").includes(tileIndex)) {
              tile = this.add
                .image(x, y, "previousblue")
                .setDisplaySize(tileSize, tileSize);
              this.add
                .text(
                  x,
                  y,
                  this.registry.get("gridValue")[tileIndex],
                  {
                    fontSize: "24px",
                    fontFamily: "Space Grotesk",
                    color: "#ffffff",
                    align: "center",
                    fontWeight: "bold",
                  }
                )
                .setOrigin(0.5, 0.5);
            }

            else if (this.registry.get("playerRedClickedPos").includes(tileIndex)) {
              tile = this.add
                .image(x, y, "previousred")
                .setDisplaySize(tileSize, tileSize);
              this.add
                .text(
                  x,
                  y,
                  this.registry.get("gridValue")[tileIndex],
                  {
                    fontSize: "24px",
                    fontFamily: "Space Grotesk",
                    color: "#ffffff",
                    align: "center",
                    fontWeight: "bold",
                  }
                )
                .setOrigin(0.5, 0.5);
            }

            else {
              tile = this.add
                .image(x, y, "unreveal")
                .setDisplaySize(tileSize, tileSize);
            }


            tile.setInteractive();
            tilesGroup.add(tile);
            if (!isRedBot && this.registry.get("firstPlayerID") !== socket.id) {
              tile.on(
                "pointerdown",
                ((index) => {
                  return () => {
                    handleClickTile(index, x, y);
                  };
                })(tileIndex)
              );
            }
            else if (isRedBot && currentPlayer == "blue") {
              tile.on(
                "pointerdown",
                ((index) => {
                  return () => {
                    handleClickTile(index, x, y);
                  };
                })(tileIndex)
              );
            }

            tileIndex++;
          }
        }
      };

      initialTileRender();

      let tempPlayer = "";

      const updateTiles = () => {
        const allRevealedPos = [
          ...this.registry.get("playerRedClickedPos"),
          ...this.registry.get("playerBlueClickedPos"),
        ];
        const isRedLocked = isLockedFunc(
          this.registry.get("playerRedClickedPos").slice(-1),
          allRevealedPos
        );
        const isBlueLocked = isLockedFunc(
          this.registry.get("playerBlueClickedPos").slice(-1),
          allRevealedPos
        );

        if (isRedLocked || isBlueLocked) {
          if (isRedLocked) this.registry.set("isRedLocked", true);
          if (isBlueLocked) this.registry.set("isBlueLocked", true);
          this.time.delayedCall(2000, () => {
            stateText.setText("Ending...");
            this.registry.set("currentRound", 5);
            this.scene.launch("GridLocked");
          });
        }
        let tileIndex = 0;
        for (let row = 0; row < gridSize; row++) {
          for (let col = 0; col < gridSize; col++) {
            const x = startX + col * (tileSize + spacing);
            const y = startY + row * (tileSize + spacing);
            let tile;

            if (this.registry.get("revealedPos").includes(tileIndex)) {
              const isRedTile = this.registry
                .get("playerRedClickedPos")
                .includes(tileIndex);

              const isBlueTile = this.registry
                .get("playerBlueClickedPos")
                .includes(tileIndex);
              if (isRedTile) {
                tile = this.add
                  .image(x, y, "previousred")
                  .setDisplaySize(tileSize, tileSize);
              } else if (isBlueTile) {
                tile = this.add
                  .image(x, y, "previousblue")
                  .setDisplaySize(tileSize, tileSize);
              } else {
                tile = this.add
                  .image(x, y, "unreveal")
                  .setDisplaySize(tileSize, tileSize);
              }
              this.add
                .text(x, y, this.registry.get("gridValue")[tileIndex], {
                  fontSize: "24px",
                  fontFamily: "Space Grotesk",
                  color: "#ffffff",
                  align: "center",
                  fontWeight: "bold",
                })
                .setOrigin(0.5, 0.5);
            }

            else if (tileIndex === this.registry.get("mysteryPos")) {
              const isRedTile = this.registry
                .get("playerRedClickedPos")
                .includes(tileIndex);

              const isBlueTile = this.registry
                .get("playerBlueClickedPos")
                .includes(tileIndex);
              if (isRedTile) {
                tile = this.add
                  .image(x, y, "revealedRedMysteryTile")
                  .setDisplaySize(tileSize, tileSize);
                this.add
                  .text(x, y, this.registry.get("gridValue")[tileIndex], {
                    fontSize: "24px",
                    fontFamily: "Space Grotesk",
                    color: "#ffffff",
                    align: "center",
                    fontWeight: "bold",
                  })
                  .setOrigin(0.5, 0.5);
              } else if (isBlueTile) {
                tile = this.add
                  .image(x, y, "revealedBlueMysteryTile")
                  .setDisplaySize(tileSize, tileSize);
                this.add
                  .text(x, y, this.registry.get("gridValue")[tileIndex], {
                    fontSize: "24px",
                    fontFamily: "Space Grotesk",
                    color: "#ffffff",
                    align: "center",
                    fontWeight: "bold",
                  })
                  .setOrigin(0.5, 0.5);
              } else {
                tile = this.add
                  .image(x, y, "roundmystery")
                  .setDisplaySize(tileSize, tileSize);
              }
            }

            else if (tileIndex === this.registry.get("trapPos") || tileIndex === this.registry.get("trapPos2")) {
              const isRedTile = this.registry
                .get("playerRedClickedPos")
                .includes(tileIndex);

              const isBlueTile = this.registry
                .get("playerBlueClickedPos")
                .includes(tileIndex);
              if (isRedTile) {
                tile = this.add
                  .image(x, y, "revealedRedTrapTile")
                  .setDisplaySize(tileSize, tileSize);
                this.add
                  .text(x, y, this.registry.get("gridValue")[tileIndex], {
                    fontSize: "24px",
                    fontFamily: "Space Grotesk",
                    color: "#ffffff",
                    align: "center",
                    fontWeight: "bold",
                  })
                  .setOrigin(0.5, 0.5);
              } else if (isBlueTile) {
                tile = this.add
                  .image(x, y, "revealedBlueTrapTile")
                  .setDisplaySize(tileSize, tileSize);
                this.add
                  .text(x, y, this.registry.get("gridValue")[tileIndex], {
                    fontSize: "24px",
                    fontFamily: "Space Grotesk",
                    color: "#ffffff",
                    align: "center",
                    fontWeight: "bold",
                  })
                  .setOrigin(0.5, 0.5);
              } else {
                tile = this.add
                  .image(x, y, "unreveal")
                  .setDisplaySize(tileSize, tileSize);
              }
            }

            else if (tileIndex === this.registry.get("round2RewardPos")) {
              const isRedTile = this.registry
                .get("playerRedClickedPos")
                .includes(tileIndex);

              const isBlueTile = this.registry
                .get("playerBlueClickedPos")
                .includes(tileIndex);
              if (isRedTile) {
                tile = this.add
                  .image(x, y, "redRewardTile")
                  .setDisplaySize(tileSize, tileSize);
                this.add
                  .text(x, y, this.registry.get("gridValue")[tileIndex], {
                    fontSize: "24px",
                    fontFamily: "Space Grotesk",
                    color: "#ffffff",
                    align: "center",
                    fontWeight: "bold",
                  })
                  .setOrigin(0.5, 0.5);
              } else if (isBlueTile) {
                tile = this.add
                  .image(x, y, "blueRewardTile")
                  .setDisplaySize(tileSize, tileSize);
                this.add
                  .text(x, y, this.registry.get("gridValue")[tileIndex], {
                    fontSize: "24px",
                    fontFamily: "Space Grotesk",
                    color: "#ffffff",
                    align: "center",
                    fontWeight: "bold",
                  })
                  .setOrigin(0.5, 0.5);
              } else {
                tile = this.add
                  .image(x, y, "roundreward")
                  .setDisplaySize(tileSize, tileSize);
              }
            }

            else if (tileIndex === this.registry.get("round5RewardPos")) {
              const isRedTile = this.registry
                .get("playerRedClickedPos")
                .includes(tileIndex);

              const isBlueTile = this.registry
                .get("playerBlueClickedPos")
                .includes(tileIndex);
              if (isRedTile) {
                tile = this.add
                  .image(x, y, "redRewardTile")
                  .setDisplaySize(tileSize, tileSize);
                this.add
                  .text(x, y, this.registry.get("gridValue")[tileIndex], {
                    fontSize: "24px",
                    fontFamily: "Space Grotesk",
                    color: "#ffffff",
                    align: "center",
                    fontWeight: "bold",
                  })
                  .setOrigin(0.5, 0.5);
              } else if (isBlueTile) {
                tile = this.add
                  .image(x, y, "blueRewardTile")
                  .setDisplaySize(tileSize, tileSize);
                this.add
                  .text(x, y, this.registry.get("gridValue")[tileIndex], {
                    fontSize: "24px",
                    fontFamily: "Space Grotesk",
                    color: "#ffffff",
                    align: "center",
                    fontWeight: "bold",
                  })
                  .setOrigin(0.5, 0.5);
              } else {
                tile = this.add
                  .image(x, y, "roundreward")
                  .setDisplaySize(tileSize, tileSize);
              }
            }

            else if (this.registry.get("playerBlueClickedPos").includes(tileIndex)) {
              tile = this.add
                .image(x, y, "previousblue")
                .setDisplaySize(tileSize, tileSize);
              this.add
                .text(
                  x,
                  y,
                  this.registry.get("gridValue")[tileIndex],
                  {
                    fontSize: "24px",
                    fontFamily: "Space Grotesk",
                    color: "#ffffff",
                    align: "center",
                    fontWeight: "bold",
                  }
                )
                .setOrigin(0.5, 0.5);
            }

            else if (this.registry.get("playerRedClickedPos").includes(tileIndex)) {
              tile = this.add
                .image(x, y, "previousred")
                .setDisplaySize(tileSize, tileSize);
              this.add
                .text(
                  x,
                  y,
                  this.registry.get("gridValue")[tileIndex],
                  {
                    fontSize: "24px",
                    fontFamily: "Space Grotesk",
                    color: "#ffffff",
                    align: "center",
                    fontWeight: "bold",
                  }
                )
                .setOrigin(0.5, 0.5);
            }

            else {
              tile = this.add
                .image(x, y, "unreveal")
                .setDisplaySize(tileSize, tileSize);
            }

            tile.setInteractive();
            tilesGroup.add(tile);
            tile.on(
              "pointerdown",
              ((index) => {
                return () => {
                  handleClickTile(index, x, y);
                };
              })(tileIndex)
            );

            tileIndex++;

          }
        }
      };

      const handleClickTile = (index, x, y) => {
        if (whichPlayer === "none" && !isBotInteractionAllowed || tempPlayer === whichPlayer) {
          console.log("not touch!");
          return;
        }

        const playerBlueClickedPos =
          this.registry.get("playerBlueClickedPos") || [];
        const playerRedClickedPos =
          this.registry.get("playerRedClickedPos") || [];
        const allClickedPositions = [
          ...playerBlueClickedPos,
          ...playerRedClickedPos,
        ];

        if (allClickedPositions.includes(index)) {
          console.log("already revealed!");
          return;
        }

        let lastPosition =
          currentPlayer === "blue"
            ? this.registry.get("playerBlueClickedPos").length > 0
              ? this.registry.get("playerBlueClickedPos").slice(-1)[0]
              : undefined
            : this.registry.get("playerRedClickedPos").length > 0
              ? this.registry.get("playerRedClickedPos").slice(-1)[0]
              : undefined;

        const isAdjacent = (lastPos, newPos) => {
          const lastRow = Math.floor(lastPos / gridSize);
          const lastCol = lastPos % gridSize;
          const newRow = Math.floor(newPos / gridSize);
          const newCol = newPos % gridSize;

          const rowDiff = Math.abs(lastRow - newRow);
          const colDiff = Math.abs(lastCol - newCol);
          return rowDiff <= 1 && colDiff <= 1;
        };

        if ((lastPosition === undefined || isAdjacent(lastPosition, index)) || (lastPosition === undefined || this.registry.get("teleportEnable"))) {
          totalClicked++;
          let anouncerText = '';
          let anouncerValue = null;
          let tempText = null;
          tempPlayer = whichPlayer;
          whichPlayer === "player1" ? "player2" : "player1";

          if (index === this.registry.get("mysteryPos")) {
            this.add
              .image(x, y, currentPlayer === "red" ? "redMysteryTile" : "blueMysteryTile")
              .setDisplaySize(tileSize, tileSize);

            if (isRedBot && currentPlayer === "red") tempText = "Your opponent selected a mystery tile";
            else tempText = "You selected a mystery tile";

            if (typeof this.registry.get("mysteryValue").value === "object" && this.registry.get("mysteryValue").value !== null) {
              if (this.registry.get("mysteryValue").value.type === "NP") {
                anouncerText = `Trap: ${this.registry.get("mysteryValue").value.value} points`;
                anouncerValue = Number(this.registry.get("mysteryValue").value.value);
                let updatedGridValue = [...this.registry.get("gridValue")];
                updatedGridValue[index] = anouncerValue;
                this.registry.set("gridValue", updatedGridValue);
              }
              else if (this.registry.get("mysteryValue").value.type === "RGP") {
                anouncerText = `Lose ${this.registry.get("mysteryValue").value.value} points to opponent`;
                anouncerValue = Number(this.registry.get("mysteryValue").value.value);
                let updatedGridValue = [...this.registry.get("gridValue")];
                updatedGridValue[index] = anouncerValue;
                this.registry.set("gridValue", updatedGridValue);

                let currentRedScore = this.registry.get("playerRedScore");
                let currentBlueScore = this.registry.get("playerBlueScore");
                if (currentPlayer === "red") {
                  this.registry.set("playerBlueScore", currentBlueScore - anouncerValue);
                }
                else {
                  this.registry.set("playerRedScore", currentRedScore - anouncerValue);
                }
              }
              else if (this.registry.get("mysteryValue").value.type === "X") {
                anouncerText = "Lose random ability";
              }
              else if (this.registry.get("mysteryValue").value.type === "P") {
                anouncerText = "Poisoned for each turn";
                this.registry.set("poisoned", {
                  currentRound: 5,
                  currentPlayer: currentPlayer,
                  poisoned: true
                });
                let currentRedScore = this.registry.get("playerRedScore");
                let currentBlueScore = this.registry.get("playerBlueScore");
                if (currentPlayer === "red") {
                  this.registry.set("playerRedScore", currentRedScore - 1);
                  poisonedRedBadge.setVisible(true);
                } else {
                  this.registry.set("playerBlueScore", currentBlueScore - 1);
                  poisonedBlueBadge.setVisible(true);
                }
              }
              else if (this.registry.get("mysteryValue").value.type === "HP") {
                anouncerText = `High Points: ${this.registry.get("mysteryValue").value.value} points`;
                anouncerValue = Number(this.registry.get("mysteryValue").value.value);
                let updatedGridValue = [...this.registry.get("gridValue")];
                updatedGridValue[index] = anouncerValue;
                this.registry.set("gridValue", updatedGridValue);
              }
              else if (this.registry.get("mysteryValue").value.type === "TP") {
                anouncerText = "Gain 1 trap protection";
              }

              else if (this.registry.get("mysteryValue").value.type === "SP") {
                anouncerText = `Steal points: ${this.registry.get("mysteryValue").value.value} points`;
                anouncerValue = Number(this.registry.get("mysteryValue").value.value);
                let currentRedScore = this.registry.get("playerRedScore");
                let currentBlueScore = this.registry.get("playerBlueScore");
                if (currentPlayer === "red") {
                  this.registry.set("playerBlueScore", currentBlueScore - anouncerValue);
                }
                else {
                  this.registry.set("playerRedScore", currentRedScore - anouncerValue);
                }
              }
              else if (this.registry.get("mysteryValue").value.type === "DP") {
                anouncerText = "x2 points next turn";
                this.registry.set("doubled", {
                  currentRound: 5,
                  currentPlayer: currentPlayer,
                  enable: true
                });
              }
            }
            else {
              if (this.registry.get("mysteryValue").type === "NE") {
                anouncerText = "No Effect";
                anouncerValue = Number(this.registry.get("mysteryValue").value);
                let updatedGridValue = [...this.registry.get("gridValue")];
                updatedGridValue[index] = anouncerValue;
                this.registry.set("gridValue", updatedGridValue);
              }
              else if (this.registry.get("mysteryValue").type === "M") {
                anouncerText = `Mystery: ${this.registry.get("mysteryValue").value} points`;
                anouncerValue = Number(this.registry.get("mysteryValue").value);
                let updatedGridValue = [...this.registry.get("gridValue")];
                updatedGridValue[index] = anouncerValue;
                this.registry.set("gridValue", updatedGridValue);
              }
            }

            this.add
              .image(x, y, currentPlayer === "red" ? "revealedRedMysteryTile" : "revealedBlueMysteryTile")
              .setDisplaySize(tileSize, tileSize);
            this.add
              .text(x, y, this.registry.get("gridValue")[index], {
                fontSize: "24px",
                fontFamily: "Space Grotesk",
                color: "#ffffff",
                align: "center",
                fontWeight: "bold",
              })
              .setOrigin(0.5, 0.5);
            currentPlayer === "blue"
              ? this.registry.set("playerBlueClickedPos", [
                ...(this.registry.get("playerBlueClickedPos") || []),
                index,
              ])
              : this.registry.set("playerRedClickedPos", [
                ...(this.registry.get("playerRedClickedPos") || []),
                index,
              ]);
          }

          else if (this.registry.get("revealedPos").includes(index)) {
            console.log("Revealed tile clicked!");
            if (isRedBot && currentPlayer === "red") tempText = "Your opponent selected a revealed tile";
            else tempText = "You selected a revealed tile";
            anouncerText = `Revealed tile: ${this.registry.get("gridValue")[index]} points`;
            this.add
              .image(x, y, currentPlayer === "red" ? "red" : "blue")
              .setDisplaySize(tileSize, tileSize);
            this.add
              .text(x, y, this.registry.get("gridValue")[index], {
                fontSize: "24px",
                fontFamily: "Space Grotesk",
                color: "#ffffff",
                align: "center",
                fontWeight: "bold",
              })
              .setOrigin(0.5, 0.5);
            currentPlayer === "blue"
              ? this.registry.set("playerBlueClickedPos", [
                ...(this.registry.get("playerBlueClickedPos") || []),
                index,
              ])
              : this.registry.set("playerRedClickedPos", [
                ...(this.registry.get("playerRedClickedPos") || []),
                index,
              ]);
          }

          else if (index === this.registry.get("trapPos")) {
            console.log("Clicked trap tile");
            if (isRedBot && currentPlayer === "red") tempText = "Your opponent selected a trap tile";
            else tempText = "You selected a trap tile";

            this.add.image(x, y, "roundtrap").setDisplaySize(tileSize, tileSize);

            this.add
              .image(x, y, currentPlayer === "red" ? "revealedRedTrapTile" : "revealedBlueTrapTile")
              .setDisplaySize(tileSize, tileSize);

            if (this.registry.get("trapValue").type === "NP") {
              anouncerText = `Trap: ${this.registry.get("trapValue").value} points`;
              anouncerValue = Number(this.registry.get("trapValue").value);
              let updatedGridValue = [...this.registry.get("gridValue")];
              updatedGridValue[index] = anouncerValue;
              this.registry.set("gridValue", updatedGridValue);
            }
            else if (this.registry.get("trapValue").type === "RGP") {
              anouncerText = `Random number: ${this.registry.get("trapValue").value} points`;
              anouncerValue = Number(this.registry.get("trapValue").value);
              let updatedGridValue = [...this.registry.get("gridValue")];
              updatedGridValue[index] = anouncerValue;
              this.registry.set("gridValue", updatedGridValue);
              if (currentPlayer === "red") {
                let currentRedScore = this.registry.get("playerRedScore");
                let currentBlueScore = this.registry.get("playerBlueScore");
                this.registry.set("playerRedScore", currentRedScore + this.registry.get("mysteryValue").value.value);
                this.registry.set("playerBlueScore", currentBlueScore - this.registry.get("mysteryValue").value.value);
              }
              else {
                let currentRedScore = this.registry.get("playerRedScore");
                let currentBlueScore = this.registry.get("playerBlueScore");
                this.registry.set("playerRedScore", currentRedScore - this.registry.get("mysteryValue").value.value);
                this.registry.set("playerBlueScore", currentBlueScore + this.registry.get("mysteryValue").value.value);
              }
            }
            else if (this.registry.get("trapValue").type === "X") {
              anouncerText = "Lose random ability";
            }
            else if (this.registry.get("trapValue").type === "P") {
              anouncerText = "Poisoned for each turn";
              this.registry.set("poisoned", {
                poisoned: true,
                currentPlayer: currentPlayer,
                currentRound: 5
              });
              let currentRedScore = this.registry.get("playerRedScore");
              let currentBlueScore = this.registry.get("playerBlueScore");
              if (currentPlayer === "red") {
                this.registry.set("playerRedScore", currentRedScore - 1);
                poisonedRedBadge.setVisible(true);
              } else {
                this.registry.set("playerBlueScore", currentBlueScore - 1);
                poisonedBlueBadge.setVisible(true);
              }
            }
            this.add
              .text(x, y, this.registry.get("gridValue")[index], {
                fontSize: "24px",
                fontFamily: "Space Grotesk",
                color: "#ffffff",
                align: "center",
                fontWeight: "bold",
              })
              .setOrigin(0.5, 0.5);

            currentPlayer === "blue"
              ? this.registry.set("playerBlueClickedPos", [
                ...(this.registry.get("playerBlueClickedPos") || []),
                index,
              ])
              : this.registry.set("playerRedClickedPos", [
                ...(this.registry.get("playerRedClickedPos") || []),
                index,
              ]);
          }

          else if (index === this.registry.get("trapPos2")) {
            console.log("Clicked trap tile2");

            if (isRedBot && currentPlayer === "red") tempText = "Your opponent selected a trap tile";
            else tempText = "You selected a trap tile";

            this.add.image(x, y, "roundtrap").setDisplaySize(tileSize, tileSize);

            this.add
              .image(x, y, currentPlayer === "red" ? "revealedRedTrapTile" : "revealedBlueTrapTile")
              .setDisplaySize(tileSize, tileSize);

            if (this.registry.get("trapValue2").type === "NP") {
              anouncerText = `Trap: ${this.registry.get("trapValue2").value} points`;
              anouncerValue = Number(this.registry.get("trapValue2").value);
              let updatedGridValue = [...this.registry.get("gridValue")];
              updatedGridValue[index] = anouncerValue;
              this.registry.set("gridValue", updatedGridValue);
            }
            else if (this.registry.get("trapValue2").type === "RGP") {
              anouncerText = `Random number: ${this.registry.get("trapValue2").value} points`;
              anouncerValue = Number(this.registry.get("trapValue2").value);
              let updatedGridValue = [...this.registry.get("gridValue")];
              updatedGridValue[index] = anouncerValue;
              this.registry.set("gridValue", updatedGridValue);

              let currentRedScore = this.registry.get("playerRedScore");
              let currentBlueScore = this.registry.get("playerBlueScore");

              if (currentPlayer === "red") {
                this.registry.set("playerRedScore", currentRedScore + this.registry.get("mysteryValue").value.value);
                this.registry.set("playerBlueScore", currentBlueScore - this.registry.get("mysteryValue").value.value);
              }
              else {
                this.registry.set("playerRedScore", currentRedScore - this.registry.get("mysteryValue").value.value);
                this.registry.set("playerBlueScore", currentBlueScore + this.registry.get("mysteryValue").value.value);
              }
            }
            else if (this.registry.get("trapValue2").type === "X") {
              anouncerText = "Lose random ability";
            }
            else if (this.registry.get("trapValue2").type === "P") {
              anouncerText = "Poisoned for each turn";
              this.registry.set("poisoned", {
                poisoned: true,
                currentPlayer: currentPlayer,
                currentRound: 5
              });
              let currentRedScore = this.registry.get("playerRedScore");
              let currentBlueScore = this.registry.get("playerBlueScore");
              if (currentPlayer === "red") {
                this.registry.set("playerRedScore", currentRedScore - 1);
                poisonedRedBadge.setVisible(true);
              } else {
                this.registry.set("playerBlueScore", currentBlueScore - 1);
                poisonedBlueBadge.setVisible(true);
              }
            }

            this.add
              .text(x, y, this.registry.get("gridValue")[index], {
                fontSize: "24px",
                fontFamily: "Space Grotesk",
                color: "#ffffff",
                align: "center",
                fontWeight: "bold",
              })
              .setOrigin(0.5, 0.5);

            currentPlayer === "blue"
              ? this.registry.set("playerBlueClickedPos", [
                ...(this.registry.get("playerBlueClickedPos") || []),
                index,
              ])
              : this.registry.set("playerRedClickedPos", [
                ...(this.registry.get("playerRedClickedPos") || []),
                index,
              ]);
          }

          else if (index === this.registry.get("round2RewardPos")) {
            console.log("round2Reward tile clicked");
            if (isRedBot && currentPlayer === "red") tempText = "Your opponent selected a reward tile";
            else tempText = "You selected a reward tile";

            this.add
              .image(x, y, currentPlayer === "blue" ? "blueRewardTile" : "redRewardTile")
              .setDisplaySize(tileSize, tileSize);

            if (this.registry.get("round2RewardValue").type === "HP") {
              anouncerText = `High Points: ${this.registry.get("round2RewardValue").value} points`;
              anouncerValue = Number(this.registry.get("round2RewardValue").value);
              let updatedGridValue = [...this.registry.get("gridValue")];
              updatedGridValue[index] = anouncerValue;
              this.registry.set("gridValue", updatedGridValue);
            }

            else if (this.registry.get("round2RewardValue").type === "TP") {
              anouncerText = "Gain 1 trap protection";
            }
            else if (this.registry.get("round2RewardValue").type === "SP") {
              anouncerText = `Steal Points: ${this.registry.get("round2RewardValue").value} points`;
              anouncerValue = Number(this.registry.get("round2RewardValue").value);
              let currentRedScore = this.registry.get("playerRedScore");
              let currentBlueScore = this.registry.get("playerBlueScore");
              if (currentPlayer === "red") {
                this.registry.set("playerBlueScore", currentBlueScore - anouncerValue);
              }
              else {
                this.registry.set("playerRedScore", currentRedScore - anouncerValue);
              }
            }

            else if (this.registry.get("round2RewardValue").type === "DP") {
              anouncerText = "x2 points next turn";
              this.registry.set("doubled", {
                currentRound: 5,
                currentPlayer: currentPlayer,
                enable: true
              });
            }
            this.add
              .text(x, y, this.registry.get("gridValue")[index], {
                fontSize: "24px",
                fontFamily: "Space Grotesk",
                color: "#ffffff",
                align: "center",
                fontWeight: "bold",
              })
              .setOrigin(0.5, 0.5);
            currentPlayer === "blue"
              ? this.registry.set("playerBlueClickedPos", [
                ...(this.registry.get("playerBlueClickedPos") || []),
                index,
              ])
              : this.registry.set("playerRedClickedPos", [
                ...(this.registry.get("playerRedClickedPos") || []),
                index,
              ]);
          }

          else if (index === this.registry.get("round5RewardPos")) {
            console.log("round5Reward tile clicked");
            if (isRedBot && currentPlayer === "red") tempText = "Your opponent selected a reward tile";
            else tempText = "You selected a reward tile";

            this.add
              .image(x, y, currentPlayer === "blue" ? "blueRewardTile" : "redRewardTile")
              .setDisplaySize(tileSize, tileSize);

            if (this.registry.get("round5RewardValue").type === "HP") {
              anouncerText = `High Points: ${this.registry.get("round5RewardValue").value} points`;
              anouncerValue = Number(this.registry.get("round5RewardValue").value);
              let updatedGridValue = [...this.registry.get("gridValue")];
              updatedGridValue[index] = anouncerValue;
              this.registry.set("gridValue", updatedGridValue);
            }

            else if (this.registry.get("round5RewardValue").type === "TP") {
              anouncerText = "Gain 1 trap protection";
            }
            else if (this.registry.get("round5RewardValue").type === "SP") {
              anouncerText = `Steal Points: ${this.registry.get("round5RewardValue").value} points`;
              anouncerValue = Number(this.registry.get("round5RewardValue").value);
              let currentRedScore = this.registry.get("playerRedScore");
              let currentBlueScore = this.registry.get("playerBlueScore");
              if (currentPlayer === "red") {
                this.registry.set("playerBlueScore", currentBlueScore - anouncerValue);
              }
              else {
                this.registry.set("playerRedScore", currentRedScore - anouncerValue);
              }
            }

            else if (this.registry.get("round5RewardValue").type === "DP") {
              anouncerText = "x2 points next turn";
              this.registry.set("doubled", {
                currentRound: 5,
                currentPlayer: currentPlayer,
                enable: true
              });
            }
            this.add
              .text(x, y, this.registry.get("gridValue")[index], {
                fontSize: "24px",
                fontFamily: "Space Grotesk",
                color: "#ffffff",
                align: "center",
                fontWeight: "bold",
              })
              .setOrigin(0.5, 0.5);
            currentPlayer === "blue"
              ? this.registry.set("playerBlueClickedPos", [
                ...(this.registry.get("playerBlueClickedPos") || []),
                index,
              ])
              : this.registry.set("playerRedClickedPos", [
                ...(this.registry.get("playerRedClickedPos") || []),
                index,
              ]);
          }

          else {
            console.log("Unrevealed tile clicked!");
            if (isRedBot && currentPlayer === "red") tempText = `Your opponent gained ${this.registry.get("gridValue")[index]} points`;
            else tempText = `You gained ${this.registry.get("gridValue")[index]} points`;
            anouncerText = '';
            this.add
              .image(x, y, currentPlayer === "red" ? "red" : "blue")
              .setDisplaySize(tileSize, tileSize);
            this.add
              .text(x, y, this.registry.get("gridValue")[index], {
                fontSize: "24px",
                fontFamily: "Space Grotesk",
                color: "#ffffff",
                align: "center",
                fontWeight: "bold",
              })
              .setOrigin(0.5, 0.5);
            currentPlayer === "blue"
              ? this.registry.set("playerBlueClickedPos", [
                ...(this.registry.get("playerBlueClickedPos") || []),
                index,
              ])
              : this.registry.set("playerRedClickedPos", [
                ...(this.registry.get("playerRedClickedPos") || []),
                index,
              ]);
          }

          let scoreMultiplier = 1;
          if (this.registry.get("doubled").enable && this.registry.get("doubled").currentPlayer === currentPlayer && this.registry.get("doubled").currentRound === this.registry.get("currentRound")) {
            scoreMultiplier = 2;
            this.registry.set("doubled", {
              currentPlayer: null,
              currentRound: null,
              enable: false
            });
          }

          const currentPlayerKey = currentPlayer === "red" ? "playerRedScore" : "playerBlueScore";
          const currentPlayerScore = this.registry.get(currentPlayerKey);

          this.registry.set(
            currentPlayerKey,
            currentPlayerScore + (this.registry.get("gridValue")[index] * scoreMultiplier)
          );

          currentPlayer === "red" ? player2Score.setText(this.registry.get("playerRedScore") + " points") : player1Score.setText(this.registry.get("playerBlueScore") + " points");

          if (currentPlayer === "blue" && totalClicked !== clickLimit) {
            player2Score.setShadow(2, 2, '#23CD75', 10);
            player2Name.setShadow(2, 2, '#23CD75', 10);
            player1Score.setShadow(0, 0, null, 0);
            player1Name.setShadow(0, 0, null, 0);
            turnText.setText(`You gained ${this.registry.get("gridValue")[index]} points`);
            caretArrow.setPosition(230, 140);
            caretArrow.setTexture("caretright");
            Bg.setTexture("battleredbg");
          }
          else if (currentPlayer === "red" && totalClicked !== clickLimit) {
            player1Score.setShadow(2, 2, '#23CD75', 10);
            player1Name.setShadow(2, 2, '#23CD75', 10);
            player2Score.setShadow(0, 0, null, 0);
            player2Name.setShadow(0, 0, null, 0);
            turnText.setText(`Your opponent gained ${this.registry.get("gridValue")[index]} points`);
            caretArrow.setPosition(170, 140);
            caretArrow.setTexture("caretleft");
            Bg.setTexture("battlebluebg");
          }

          turnText.setText(tempText + "\n" + anouncerText);
          let announcerState = tempText + "\n" + anouncerText;

          currentPlayer = currentPlayer === "red" ? "blue" : "red";

          if (currentPlayer === "red" && !botClicked && isRedBot) {
            whichPlayer = "none";
            this.time.delayedCall(2000, botPlay);
          }

          socket.emit("clicked_tile", {
            updatedGridValue: this.registry.get("gridValue"),
            playerRedClickedPos: this.registry.get("playerRedClickedPos"),
            playerBlueClickedPos: this.registry.get("playerBlueClickedPos"),
            currentPlayer: currentPlayer,
            currentPlayerScore: currentPlayer === "red" ? this.registry.get("playerBlueScore") : this.registry.get("playerRedScore"),
            totalClicked: totalClicked,
            whichPlayer: whichPlayer,
            prevID: socket.id,
            announcerState: announcerState
          });

          if (isRedBot) {
            if (totalClicked == clickLimit) {
              tilesGroup.children.iterate((tile) => {
                tile.disableInteractive();
              });

              const allRevealedPos = [
                ...this.registry.get("playerRedClickedPos"),
                ...this.registry.get("playerBlueClickedPos"),
              ];
              const isRedLocked = isLockedFunc(
                this.registry.get("playerRedClickedPos").slice(-1),
                allRevealedPos
              );
              const isBlueLocked = isLockedFunc(
                this.registry.get("playerBlueClickedPos").slice(-1),
                allRevealedPos
              );

              if (isRedLocked) {
                this.time.delayedCall(2000, () => {
                  stateText.setText("Ending...");
                  this.registry.set("currentRound", 5);
                  this.registry.set("isRedLocked", true);
                  this.scene.launch("GridLocked");
                });
              }
              else if (isBlueLocked) {
                this.time.delayedCall(2000, () => {
                  stateText.setText("Ending...");
                  this.registry.set("currentRound", 5);
                  this.registry.set("isBlueLocked", true);
                  this.scene.launch("GridLocked");
                });
              }
              else {
                this.time.delayedCall(2000, () => {
                  socket.off("update_game_state");
                  stateText.setText("Ending...");
                  this.registry.set("currentRound", 5);
                  this.scene.launch("RoundLoading");
                });
              }
            }
          }
        } else {
          console.log("Invalid move");
        }
      };

      socket.on("update_game_state", (newState) => {
        this.registry.set("gridValue", newState.updatedGridValue);
        this.registry.set("playerBlueClickedPos", newState.playerBlueClickedPos);
        this.registry.set("playerRedClickedPos", newState.playerRedClickedPos);
        currentPlayer = newState.currentPlayer;
        whichPlayer = newState.whichPlayer;

        let announcerState = newState.announcerState;

        if (newState.prevID !== socket.id) {
          announcerState = announcerState.includes("You") ? announcerState.replace("You", "Your opponent") : announcerState.replace("Your opponent", "You");
          turnText.setText(announcerState);
        }
        else if (newState.prevID === socket.id) {
          turnText.setText(announcerState);
        }

        if (newState.totalClicked !== clickLimit) {
          counter = 21;
          if (newState.currentPlayer === "red") {
            Bg.setTexture("battleredbg");
            this.registry.set("playerBlueScore", newState.currentPlayerScore);
            player1Score.setText(newState.currentPlayerScore + " points");
            caretArrow.setPosition(230, 140);
            caretArrow.setTexture("caretright");
            player2Score.setShadow(2, 2, '#23CD75', 10);
            player2Name.setShadow(2, 2, '#23CD75', 10);
            player1Score.setShadow(0, 0, null, 0);
            player1Name.setShadow(0, 0, null, 0);
          }
          else {
            Bg.setTexture("battlebluebg");
            this.registry.set("playerRedScore", newState.currentPlayerScore);
            player2Score.setText(newState.currentPlayerScore + " points");
            caretArrow.setPosition(170, 140);
            caretArrow.setTexture("caretleft");
            player1Score.setShadow(2, 2, '#23CD75', 10);
            player1Name.setShadow(2, 2, '#23CD75', 10);
            player2Score.setShadow(0, 0, null, 0);
            player2Name.setShadow(0, 0, null, 0);
          }
        }
        else {
          newState.currentPlayer === "red" ? Bg.setTexture("battlebluebg") : Bg.setTexture("battleredbg");
          if (newState.currentPlayer === "red") {
            Bg.setTexture("battlebluebg");

            this.registry.set("playerBlueScore", newState.currentPlayerScore);
            player1Score.setText(newState.currentPlayerScore + " points");
            caretArrow.setPosition(170, 140);
            caretArrow.setTexture("caretleft");
            player1Score.setShadow(2, 2, '#23CD75', 10);
            player1Name.setShadow(2, 2, '#23CD75', 10);
            player2Score.setShadow(0, 0, null, 0);
            player2Name.setShadow(0, 0, null, 0);
          }
          else {
            Bg.setTexture("battleredbg");
            this.registry.set("playerRedScore", newState.currentPlayerScore);
            player2Score.setText(newState.currentPlayerScore + " points");
            caretArrow.setPosition(230, 140);
            caretArrow.setTexture("caretright");
            player2Score.setShadow(2, 2, '#23CD75', 10);
            player2Name.setShadow(2, 2, '#23CD75', 10);
            player1Score.setShadow(0, 0, null, 0);
            player1Name.setShadow(0, 0, null, 0);
          }
        }

        updateTiles();

        if (newState.totalClicked == 2) {
          tilesGroup.children.iterate((tile) => {
            tile.disableInteractive();
          });

          const allRevealedPos = [
            ...this.registry.get("playerRedClickedPos"),
            ...this.registry.get("playerBlueClickedPos"),
          ];
          const isRedLocked = isLockedFunc(
            this.registry.get("playerRedClickedPos").slice(-1),
            allRevealedPos
          );
          const isBlueLocked = isLockedFunc(
            this.registry.get("playerBlueClickedPos").slice(-1),
            allRevealedPos
          );


          if (isRedLocked || isBlueLocked) {
            if (isRedLocked) this.registry.set("isRedLocked", true);
            if (isBlueLocked) this.registry.set("isBlueLocked", true);
            this.time.delayedCall(2000, () => {
              socket.off("update_game_state");
              stateText.setText("Ending...");
              this.registry.set("currentRound", 5);
              this.scene.launch("GridLocked");
            });
          } else {
            this.time.delayedCall(2000, () => {
              socket.off("update_game_state");
              stateText.setText("Ending...");
              this.registry.set("currentRound", 5);
              this.scene.launch("RoundLoading");
            });
          }
        }
      });
    }
    if (this.registry.get("isRedBot")) startRound();
  }
};

export default Round5;
