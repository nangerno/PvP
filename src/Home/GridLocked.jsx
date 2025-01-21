const GridLocked = {
    key: "GridLocked",
    preload: function () {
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
        "victory",
        "rematch",
        "nextmatch",
      ];
      assets.forEach((asset) => this.load.image(asset, `${asset}.png`));
  
      this.load.spritesheet("home-background", "home-background.png", {
        frameWidth: 5760 / 6,
        frameHeight: 5400 / 10,
      });
      this.load.image("player1", "player1.png");
    },
    create: function () {
      const defeatBg = this.add.image(200, 400, "gridlocked");
      
      const matchingText = this.add
        .text(200, 350, "GRIDLOCKED", {
          fontSize: "32px",
          fontFamily: "Arial",
          color: "#ffffff",
          align: "center",
        })
        .setOrigin(0.5, 0.5);
  
      let counter = 5;
  
      const counterText = this.add
        .text(200, 380, `Exit to Home in ${counter}`, {
          fontSize: "20px",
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
            counterText.setText(`Exit to Home in ${counter}`);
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
  
      const rematchButton = this.add.image(100, 435, "rematch");
      rematchButton.setInteractive();
      rematchButton.on("pointerdown", ()=> {
          this.scene.start("Matching");
      })
      const nextMatchButton = this.add.image(300, 435, "nextmatch");
      nextMatchButton.setInteractive();
      nextMatchButton.on("pointerdown", () => {
          this.scene.start("Matching");
      })
      this.time.delayedCall(2000, () => {
        // this.scene.stop("Matching");
        // this.scene.start("MatchingFound");
      });
    },
    update: function () {},
  };
  
  export default GridLocked;
  