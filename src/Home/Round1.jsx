const Round1 = {
  key: "Round1",
  preload: function () {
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
      "red",
      "blue",
      "coinhead",
      "cointail",
      "caretleft",
      "caretright",
      "roundmystery",
    ];
    assets.forEach((asset) => this.load.image(asset, `${asset}.png`));
  },
  create: function () {
    let currentPlayer = this.game.config.firstPlayer;
    const isRedBot = !this.game.config.redPlayer;

    this.registry.set("playerBlueClickedPos", []);
    this.registry.set("playerRedClickedPos", []);

    const Bg = this.add.image(
      200,
      400,
      currentPlayer === "blue" ? "battlebluebg" : "battleredbg"
    );
    Bg.setDisplaySize(this.cameras.main.width, this.cameras.main.height);

    const BattleBanner = this.add.image(200, 20, "battlebanner");
    BattleBanner.setDisplaySize(this.cameras.main.width, 120);
    this.add
      .text(200, 30, "Round 1", {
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
    hourlass.setScale(1.8);
    this.tweens.add({
      targets: hourlass,
      angle: 180,
      duration: 1000,
      ease: "Linear",
      repeat: -1,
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

    // Round 1 Logic here

    const tileSize = 60;
    const gridSize = 4;
    const startX = 92.5;
    const startY = 295;
    const spacing = 10;
    const clickLimit = 2;

    const revealedPositions = this.registry.get("revealedPos");
    const mysteryTilePos = this.registry.get("mysteryPos");
    const gridValue = this.registry.get("gridValue");

    let tileIndex = 0;
    let totalClicked = 0;
    const tilesGroup = this.add.group();

    const botPlay = () => {
      if(totalClicked == clickLimit) return;
      const playerRedClickedPos = this.registry.get("playerRedClickedPos") || [];
      const allClickedPositions = [
        ...this.registry.get("playerBlueClickedPos"),
        ...playerRedClickedPos,
      ];

      const gridValue = this.registry.get("gridValue");
      let validPositions = gridValue.map((_, index) => index).filter(
        (index) => !allClickedPositions.includes(index)
      );

      if (validPositions.length > 0) {
        const botChoice =
          validPositions[Math.floor(Math.random() * validPositions.length)];

        const tile = tilesGroup.getChildren()[botChoice];
        tile.emit("pointerdown");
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
        if (revealedPositions.includes(tileIndex)) {
          tile = this.add
            .image(x, y, "unreveal")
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
        } else if (tileIndex === mysteryTilePos) {
          tile = this.add
            .image(x, y, "roundmystery")
            .setDisplaySize(tileSize, tileSize);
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

            const isAdjacent = (lastPos, newPos) => {
              const lastRow = Math.floor(lastPos / gridSize);
              const lastCol = lastPos % gridSize;
              const newRow = Math.floor(newPos / gridSize);
              const newCol = newPos % gridSize;

              const rowDiff = Math.abs(lastRow - newRow);
              const colDiff = Math.abs(lastCol - newCol);
              return rowDiff <= 1 && colDiff <= 1;
            };

            if (lastPosition === undefined || isAdjacent(lastPosition, index)) {
              const currentPlayerKey =
                currentPlayer === "red" ? "playerRedScore" : "playerBlueScore";
              const currentPlayerScore = this.registry.get(currentPlayerKey);

              this.registry.set(
                currentPlayerKey,
                currentPlayerScore + gridValue[index]
              );
              if (index === mysteryTilePos) {
                console.log("Mystery tile clicked!");
                tile = this.add
                  .image(x, y, currentPlayer === "red" ? "red" : "blue")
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
                currentPlayer === "blue"
                  ? this.registry.set("playerBlueClickedPos", [
                      ...(this.registry.get("playerBlueClickedPos") || []),
                      index,
                    ])
                  : this.registry.set("playerRedClickedPos", [
                      ...(this.registry.get("playerRedClickedPos") || []),
                      index,
                    ]);
              } else if (revealedPositions.includes(index)) {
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
              } else {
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

                // update player postions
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


            

            if (currentPlayer === "blue" && isRedBot) {
              this.time.delayedCall(1000, botPlay);
            }

            if (totalClicked == clickLimit) {
              
              tilesGroup.children.iterate((tile) => {
                tile.disableInteractive();
              });
              this.time.delayedCall(2000, () => {
                stateText.setText("Ending...");
                this.registry.set("currentRound", 1);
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

export default Round1;
