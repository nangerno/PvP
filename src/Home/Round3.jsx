const Round3 = {
  key: "Round3",
  preload: function () {
    // this.load.setPath("assets");
    const assets = [
      "bg",
      "card",
      "selectwagertext",
      "match-bg",
      "logo-background",
      "logo",
      "progressbar",
      "confirmbutton",
      "player1",
      "player2",
      "home-background",
      "battlebg",
      "battlebluebg",
      "battleredbg",
      "battlebanner",
      "question",
      "arrowleft",
      "hourlass",
      "unreveal",
      "mystery",
      "coinhead",
      "cointail",
      "previousred",
      "previousblue",
      "red",
      "blue",
      "coinhead",
      "cointail",
      "caretleft",
      "caretright",
      "roundmystery",
      "roundreward",
      "roundtrap",
    ];
    assets.forEach((asset) => this.load.image(asset, `${asset}.png`));
  },
  create: function () {
    console.log("==>revealed Postion", this.registry.get("revealedPos"));
    console.log("==>mystery Postion", this.registry.get("mysteryPos"));
    console.log("==>grid Value", this.registry.get("gridValue"));
    let currentPlayer = this.game.config.firstPlayer;
    const isRedBot = !this.game.config.redPlayer;

    const Bg = this.add.image(
      200,
      400,
      currentPlayer === "blue" ? "battlebluebg" : "battleredbg"
    );
    Bg.setDisplaySize(this.cameras.main.width, this.cameras.main.height);
    const BattleBanner = this.add.image(200, 20, "battlebanner");
    BattleBanner.setDisplaySize(this.cameras.main.width, 120);
    this.add
      .text(200, 30, "Round 3", {
        fontSize: "24px",
        fontFamily: "Arial",
        color: "#ffffff",
        align: "center",
      })
      .setOrigin(0.5, 0.5);
    const stateText = this.add
      .text(200, 54, currentPlayer === "blue" ? "Mark's Turn" : "Lily’s Turn", {
        fontSize: "18px",
        fontFamily: "Arial",
        color: "#ffffff",
        align: "center",
      })
      .setOrigin(0.5, 0.5);
    const turnText = this.add
      .text(200, 210, "It's your turn!", {
        fontSize: "24px",
        fontFamily: "Arial",
        color: "#ffffff",
        align: "center",
      })
      .setOrigin(0.5, 0.5);

    const ArrowLeft = this.add.image(50, 40, "arrowleft");
    const QuestionButton = this.add.image(350, 40, "question");
    const hourlass = this.add.image(200, 120, "hourlass");
    hourlass.setScale(1.5);

    const caretArrow = this.add.image(
      currentPlayer === "blue" ? 170 : 230,
      140,
      currentPlayer === "blue" ? "caretleft" : "caretright"
    );
    const player1 = this.add.image(100, 120, "player1");
    const player1Name = this.add
      .text(100, 150, "Mark Miles", {
        fontSize: "12px",
        fontFamily: "Arial",
        color: "#ffffff",
        align: "center",
      })
      .setOrigin(0.5, 0.5);
    const player1Score = this.add
      .text(100, 170, "0 points", {
        fontSize: "20px",
        fontFamily: "Arial",
        color: "#ffffff",
        align: "center",
      })
      .setOrigin(0.5, 0.5);
    const player2 = this.add.image(300, 120, "player2");
    const player2Name = this.add
      .text(300, 150, "Lily James", {
        fontSize: "12px",
        fontFamily: "Arial",
        color: "#ffffff",
        align: "center",
      })
      .setOrigin(0.5, 0.5);
    const player2Score = this.add
      .text(300, 170, "0 points", {
        fontSize: "20px",
        fontFamily: "Arial",
        color: "#ffffff",
        align: "center",
      })
      .setOrigin(0.5, 0.5);

    let counter = 20;
    const counterText = this.add
      .text(200, 160, `${counter}`, {
        fontSize: "32px",
        fontFamily: "Arial",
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
          //   this.add
          //     .text(200, 210, "Game start!", {
          //       fontSize: "24px",
          //       fontFamily: "Arial",
          //       color: "#ffffff",
          //       align: "center",
          //     })
          //     .setOrigin(0.5, 0.5);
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

    const tileSize = 60;
    const gridSize = 4;
    const startX = 92.5;
    const startY = 295;
    const spacing = 10;
    const clickLimit = 2;
    let totalClicked = 0;

    const getRandomPosition = (min, max) =>
      Math.floor(Math.random() * (max - min + 1)) + min;
    const gridValue = this.registry.get("gridValue");
    let trapPos, trapPos2;

    do {
      trapPos = getRandomPosition(0, 15);
    } while (
      this.registry.get("revealedPos").includes(trapPos) ||
      this.registry.get("playerBlueClickedPos").includes(trapPos) ||
      this.registry.get("playerRedClickedPos").includes(trapPos) ||
      this.registry.get("mysteryPos") === trapPos ||
      this.registry.get("round2RewardPos") === trapPos
    );
    
    do {
      trapPos2 = getRandomPosition(0, 15);
    } while (
      trapPos2 === trapPos ||
      this.registry.get("revealedPos").includes(trapPos2) ||
      this.registry.get("playerBlueClickedPos").includes(trapPos2) ||
      this.registry.get("playerRedClickedPos").includes(trapPos2) ||
      this.registry.get("mysteryPos") === trapPos2 ||
      this.registry.get("round2RewardPos") === trapPos2
    );
    this.registry.set("trapPos", trapPos);
    this.registry.set("trapPos2", trapPos2);

    console.log("==>trapPos", trapPos);
    console.log("==>trapPos2", trapPos2);

    let tileIndex = 0;
    const tilesGroup = this.add.group();



    const isPlayerLocked = (currentPosition, gridSize, playerPositions, opponentPositions) => {
      const directions = [-1, 1, -gridSize, gridSize, -gridSize - 1, -gridSize + 1, gridSize - 1, gridSize + 1];
      const occupiedPositions = [...playerPositions, ...opponentPositions];

      const isValidMove = (position) => {
        if (position < 0 || position >= gridSize * gridSize) return false;
        if (Math.abs(position % gridSize - currentPosition % gridSize) > 1) return false; // Ensure the move is within the same row or adjacent rows
        return !occupiedPositions.includes(position);
      }

      return !directions.some(direction => isValidMove(currentPosition + direction)); // If no valid move, player is locked
    }



    const botPlay = () => {
      if (totalClicked === clickLimit) return;
    
      const playerRedClickedPos = this.registry.get("playerRedClickedPos") || [];
      const allClickedPositions = [
        ...this.registry.get("playerBlueClickedPos"),
        ...playerRedClickedPos,
        ...this.registry.get("revealedPos"),
      ];
    
      const gridValue = this.registry.get("gridValue");
    
      // Function to check adjacency
      const isAdjacent = (lastPos, newPos) => {
        const lastRow = Math.floor(lastPos / gridSize);
        const lastCol = lastPos % gridSize;
        const newRow = Math.floor(newPos / gridSize);
        const newCol = newPos % gridSize;
        const rowDiff = Math.abs(lastRow - newRow);
        const colDiff = Math.abs(lastCol - newCol);
        return rowDiff <= 1 && colDiff <= 1;
      };
    
      // Get bot's last position or undefined if no moves yet
      const botLastPosition =
        playerRedClickedPos.length > 0 ? playerRedClickedPos.slice(-1)[0] : undefined;
    
      // Filter valid positions for the bot
      let validPositions = gridValue
        .map((_, index) => index)
        .filter((index) => !allClickedPositions.includes(index))
        .filter((index) => {
          // If no previous position, all positions are valid
          if (botLastPosition === undefined) return true;
          // Otherwise, ensure the position is adjacent
          return isAdjacent(botLastPosition, index);
        });
    
      // If there are valid positions, make a move
      if (validPositions.length > 0) {
        const botChoice =
          validPositions[Math.floor(Math.random() * validPositions.length)];
    
        const tile = tilesGroup.getChildren()[botChoice];
        tile.emit("pointerdown"); // Simulate a click on the chosen tile
      } else {
        console.log("No valid moves for bot!");
      }
    };
    
    
    if (currentPlayer === "red" && isRedBot) {
      this.time.delayedCall(1000, botPlay);
    }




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
            .text(x, y, gridValue[tileIndex], {
              fontSize: "24px",
              fontFamily: "Arial",
              color: "#ffffff",
              align: "center",
              fontWeight: "bold",
            })
            .setOrigin(0.5, 0.5);
        } else if (tileIndex === this.registry.get("mysteryPos")) {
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
            this.add
              .text(x, y, this.registry.get("mysteryValue"), {
                fontSize: "24px",
                fontFamily: "Arial",
                color: "#ffffff",
                align: "center",
                fontWeight: "bold",
              })
              .setOrigin(0.5, 0.5);
          } else if (isBlueTile) {
            tile = this.add
              .image(x, y, "previousblue")
              .setDisplaySize(tileSize, tileSize);
            this.add
              .text(x, y, this.registry.get("mysteryValue"), {
                fontSize: "24px",
                fontFamily: "Arial",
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
        } else if (
          this.registry.get("playerBlueClickedPos").includes(tileIndex)
        ) {
          tile = this.add
            .image(x, y, "previousblue")
            .setDisplaySize(tileSize, tileSize);
          this.add
            .text(x, y, gridValue[tileIndex], {
              fontSize: "24px",
              fontFamily: "Arial",
              color: "#ffffff",
              align: "center",
              fontWeight: "bold",
            })
            .setOrigin(0.5, 0.5);
        } else if (
          this.registry.get("playerRedClickedPos").includes(tileIndex)
        ) {
          tile = this.add
            .image(x, y, "previousred")
            .setDisplaySize(tileSize, tileSize);
          this.add
            .text(x, y, gridValue[tileIndex], {
              fontSize: "24px",
              fontFamily: "Arial",
              color: "#ffffff",
              align: "center",
              fontWeight: "bold",
            })
            .setOrigin(0.5, 0.5);
        } else if (tileIndex === this.registry.get("round2RewardPos")) {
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
            this.add
              .text(x, y, gridValue[tileIndex], {
                fontSize: "24px",
                fontFamily: "Arial",
                color: "#ffffff",
                align: "center",
                fontWeight: "bold",
              })
              .setOrigin(0.5, 0.5);
          } else if (isBlueTile) {
            tile = this.add
              .image(x, y, "previousblue")
              .setDisplaySize(tileSize, tileSize);
            this.add
              .text(x, y, gridValue[tileIndex], {
                fontSize: "24px",
                fontFamily: "Arial",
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
        } else {
          tile = this.add
            .image(x, y, "unreveal")
            .setDisplaySize(tileSize, tileSize);
        }

        tile.setInteractive();
        tilesGroup.add(tile);

        ((index) => {
          tile.on("pointerdown", () => {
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

            totalClicked++;

            let lastPosition =
              currentPlayer === "blue"
                ? this.registry.get("playerBlueClickedPos").length > 0
                  ? this.registry.get("playerBlueClickedPos").slice(-1)[0]
                  : undefined
                : this.registry.get("playerRedClickedPos").length > 0
                ? this.registry.get("playerRedClickedPos").slice(-1)[0]
                : undefined;

            // Helper function to check if the move is valid
            const isAdjacent = (lastPos, newPos) => {
              const lastRow = Math.floor(lastPos / gridSize);
              const lastCol = lastPos % gridSize;
              const newRow = Math.floor(newPos / gridSize);
              const newCol = newPos % gridSize;

              // Check if the new position is adjacent to the last position (horizontal, vertical, or diagonal)
              const rowDiff = Math.abs(lastRow - newRow);
              const colDiff = Math.abs(lastCol - newCol);
              return rowDiff <= 1 && colDiff <= 1;
            };

            // If the player hasn't clicked any tile yet, or it's their first move, allow the click
            if (lastPosition === undefined || isAdjacent(lastPosition, index)) {
              const currentPlayerKey =
                currentPlayer === "red" ? "playerRedScore" : "playerBlueScore";
              const currentPlayerScore = this.registry.get(currentPlayerKey);

              this.registry.set(
                currentPlayerKey,
                currentPlayerScore + gridValue[index]
              );
              if (index === this.registry.get("mysteryPos")) {
                console.log("Mystery tile clicked!");
                tile = this.add
                  .image(x, y, currentPlayer === "red" ? "red" : "blue")
                  .setDisplaySize(tileSize, tileSize);
                this.add
                  .text(x, y, gridValue[index], {
                    fontSize: "24px",
                    fontFamily: "Arial",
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
              } else if (this.registry.get("revealedPos").includes(index)) {
                console.log("Revealed tile clicked!");
                tile = this.add
                  .image(x, y, currentPlayer === "red" ? "red" : "blue")
                  .setDisplaySize(tileSize, tileSize);
                this.add
                  .text(x, y, gridValue[index], {
                    fontSize: "24px",
                    fontFamily: "Arial",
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
              } else if (index === this.registry.get("trapPos")) {
                console.log("Clicked trap tile");
                tile = this.add
                  .image(x, y, "roundtrap")
                  .setDisplaySize(tileSize, tileSize);
                this.time.delayedCall(500, () => {
                  tile = this.add
                    .image(x, y, currentPlayer === "red" ? "blue" : "red")
                    .setDisplaySize(tileSize, tileSize);
                  this.add
                    .text(x, y, this.registry.get("trapValue"), {
                      fontSize: "24px",
                      fontFamily: "Arial",
                      color: "#ffffff",
                      align: "center",
                      fontWeight: "bold",
                    })
                    .setOrigin(0.5, 0.5);
                });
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
                tile = this.add
                  .image(x, y, "roundtrap")
                  .setDisplaySize(tileSize, tileSize);
                this.time.delayedCall(500, () => {
                  tile = this.add
                    .image(x, y, currentPlayer === "red" ? "blue" : "red")
                    .setDisplaySize(tileSize, tileSize);
                  this.add
                    .text(x, y, this.registry.get("trapValue2"), {
                      fontSize: "24px",
                      fontFamily: "Arial",
                      color: "#ffffff",
                      align: "center",
                      fontWeight: "bold",
                    })
                    .setOrigin(0.5, 0.5);
                });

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
                tile = this.add
                  .image(x, y, currentPlayer === "red" ? "red" : "blue")
                  .setDisplaySize(tileSize, tileSize);
                this.add
                  .text(x, y, gridValue[index], {
                    fontSize: "24px",
                    fontFamily: "Arial",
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

              // Toggle the player and update the UI
              
              turnText.setText(
                currentPlayer === "blue" ? "Mark's Turn" : "Lily’s Turn"
              );
              caretArrow.setPosition(currentPlayer === "blue" ? 170 : 230, 140);
              caretArrow.setTexture(
                currentPlayer === "blue" ? "caretleft" : "caretright"
              );
              Bg.setTexture(
                currentPlayer === "blue" ? "battlebluebg" : "battleredbg"
              );
            } else {
              console.log("Invalid move");
              totalClicked--;
            }
            
            const isLocked = isPlayerLocked(index, gridSize, playerBlueClickedPos, playerRedClickedPos);
            if (isLocked) {
              console.log(`${currentPlayer=='red'?'blue':'red'} is locked and cannot move.`);
              this.registry.set("gameOver", true);
              tilesGroup.children.iterate((tile) => {
                tile.disableInteractive();
              });
              return;
            }


            
            if (currentPlayer === "blue" && isRedBot) {
              this.time.delayedCall(1000, botPlay);
            }



            if (totalClicked == clickLimit) {
              tilesGroup.children.iterate((tile) => {
                tile.disableInteractive();
              });
              this.time.delayedCall(2000, () => {
                stateText.setText("Ending...");
                this.registry.set("currentRound", 3);
                this.scene.launch("RoundLoading");
              });
            }

            currentPlayer = currentPlayer === "red" ? "blue" : "red";
            
          });
        })(tileIndex);

        tileIndex++;
      }
    }
  },
  update: function () {},
};

export default Round3;
