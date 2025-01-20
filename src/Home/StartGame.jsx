const StartGame = {
  key: "StartGame",
  preload: function () {
    // this.load.setPath("assets");
    const assets = [
      "bg",
      "card",
      "selectwagertext",
      "match-bg",
      "logo-background",
      "logo",
      "home-menu",
      "progressbar",
      "confirmbutton",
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
      "coinhead",
      "cointail",
    ];
    assets.forEach((asset) => this.load.image(asset, `${asset}.png`));
    this.load.spritesheet("home-background", "home-background.png", {
      frameWidth: 5760 / 6,
      frameHeight: 5400 / 10,
    });
  },
  create: function () {
    const Bg = this.add.image(200, 400, "battlebg");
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
    const ArrowLeft = this.add.image(50, 40, "arrowleft");
    const QuestionButton = this.add.image(350, 40, "question");
    const hourlass = this.add.image(200, 120, "hourlass");
    hourlass.setScale(1.5);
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
          this.add
            .text(200, 210, "Game start!", {
              fontSize: "24px",
              fontFamily: "Arial",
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

    const tileSize = 60;
    const gridSize = 4;
    const startX = 90;
    const startY = 300;
    const spacing = 10;

    const getRandomPosition = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
    
    const revealedPositions = this.game.config.revealedPositions || [];
    let mysteryTilePos = this.game.config.mysteryTilePos;

    while(revealedPositions.length < 2) {
      const randomPos = getRandomPosition(0, 15);
      if (!revealedPositions.includes(randomPos)) {
        revealedPositions.push(randomPos);
      }
    }
    
    do {
      mysteryTilePos = getRandomPosition(0, 15);
    } while (revealedPositions.includes(mysteryTilePos));
    let tileIndex = 0;

    for (let row = 0; row < gridSize; row++) {
      for (let col = 0; col < gridSize; col++) {
        const x = startX + col * (tileSize + spacing);
        const y = startY + row * (tileSize + spacing);
        let tile;
        if (revealedPositions.includes(tileIndex)) {
          tile = this.add.image(x, y, "unreveal").setDisplaySize(tileSize, tileSize);
          this.add
          .text(x, y, getRandomPosition(2, 5), {
            fontSize: "24px",
            fontFamily: "Arial",
            color: "#ffffff",
            align: "center",
            fontWeight: "bold",
          })
          .setOrigin(0.5, 0.5);
        } else if(tileIndex === mysteryTilePos) {
          tile = this.add.image(x, y, "mystery").setDisplaySize(tileSize, tileSize);
        } else {
          tile = this.add.image(x, y, "unreveal").setDisplaySize(tileSize, tileSize);
        }

        tile.setInteractive();

        ((index) => {
          tile.on("pointerdown", () => {
            console.log(`Tile clicked at index: ${index}`);
            if (index === mysteryTilePos) {
              console.log("Mystery tile clicked!");
              tile = this.add.image(x, y, "red").setDisplaySize(tileSize, tileSize);
            } else if (revealedPositions.includes(index)) {
              console.log("Revealed tile clicked!");
              tile = this.add.image(x, y, "red").setDisplaySize(tileSize, tileSize);
            } else {
              console.log("Unrevealed tile clicked!");
              tile = this.add.image(x, y, "red").setDisplaySize(tileSize, tileSize);
            }
          });
        })(tileIndex);

        tileIndex++;
      }

    }
    const centerX = this.cameras.main.width / 2;
    const centerY = this.cameras.main.height / 2;
    const coin = this.add.sprite(centerX, centerY, "coinhead");
    const isHeads = Math.random() > 0.5;
    const throwCoin = () => {
      this.tweens.add({
        targets: coin,
        scale: 3,
        angle: 1080,
        duration: 1500,
        ease: "Cubic.easeOut",
        onComplete: () => {
          coin.setTexture(isHeads ? "coinhead" : "cointail");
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
    coin.setInteractive();
    coin.on("pointerdown", () => {
      throwCoin();
      this.time.delayedCall(4000, () => {
        coin.destroy();
        this.game.config.firstPlayer = isHeads?'blue':'red';

        this.anims.create({
          key: "homeBackgroundAnim",
          frames: this.anims.generateFrameNumbers("home-background", {
            start: 0,
            end: 59,
          }),
          frameRate: 30,
          repeat: -1,
        });
        const homeGif = this.add
          .sprite(200, 400, "home-background")
          .play("homeBackgroundAnim");
        homeGif.setScale(0.43);
    
        const matchingText = this.add
          .text(200, 400, "Round 1", {
            fontSize: "28px",
            fontFamily: "Arial",
            color: "#ffffff",
            align: "center",
          })
          .setOrigin(0.5, 0.5);
        this.add
          .text(200, 430, "2 tiles are revealed.", {
            fontSize: "20px",
            fontFamily: "Arial",
            color: "#ffffff",
            align: "center",
          })
          .setOrigin(0.5, 0.5);

        this.add
          .text(
            200,
            54,
            this.game.config.firstPlayer === "blue" ? "Mark's Turn" : "Lily’s Turn",
            {
              fontSize: "18px",
              fontFamily: "Arial",
              color: "#ffffff",
              align: "center",
            }
          )
          .setOrigin(0.5, 0.5);
        
          this.add
          .text(200, 210, "It's your turn!", {
            fontSize: "24px",
            fontFamily: "Arial",
            color: "#ffffff",
            align: "center",
          })
          .setOrigin(0.5, 0.5);

        this.time.delayedCall(2000, () => {
          this.scene.start("Round");
        });

        
      });
      
    });
  },
  update: function () {},
};

export default StartGame;
