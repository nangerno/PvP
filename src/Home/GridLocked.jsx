import socket from "../socket";

const GridLocked = {
  key: "GridLocked",
  preload: function () {
    const assets = [
      "rematch",
      "nextmatch",
      "gridlocked",
      "gridlockedLabel",
    ];
    assets.forEach((asset) => this.load.image(asset, `${asset}.png`));
    this.load.video("loading", "loading.mp4");
  },
  create: function () {
    const video = this.add.video(200, 400, 'loading').setOrigin(0.5, 0.5);
    video.setDisplaySize(110, 120);
    video.play(true);
    video.on("complete", () => {
      console.log("completed playing video")
    }, this)

    
    console.log()
    let whichScene = null;
    if(this.registry.get("detectColor").socketID === socket.id) {
      whichScene = this.registry.get(this.registry.get("detectColor").color)?"DEFEAT":"VICTORY";
    }
    else {
      whichScene = this.registry.get(this.registry.get("detectColor").color)?"VICTORY":"DEFEAT";
    }

    if(this.registry.get("isRedBot")) {
      if (this.registry.get("isRedLocked")) {
        whichScene = "VICTORY";
      } else {
        whichScene = "DEFEAT";
      }
      if (this.registry.get("isBlueLocked")) {
        whichScene = "DEFEAT";
      } else {
        whichScene = "VICTORY";
      }
    }

    this.registry.set("isRedLocked", false);
    this.registry.set("isBlueLocked", false);

    this.add.text(200, 360, whichScene, {
        fontSize: "bold 48px",
        fontFamily: "Space Grotesk",
        color: "#ffffff",
        align: "center",
        
    })
    .setOrigin(0.5, 0.5)
    .setShadow(2, 2, "#23CD75", 10);
    this.add
      .text(200, 400, "By Gridlock", {
        fontSize: "bold 24px",
        fontFamily: "Space Grotesk",
        color: "#ffffff",
        align: "center",
        
      })
      .setOrigin(0.5, 0.5)
      .setShadow(2, 2, "#23CD75", 10);

    let counter = 5;

    const counterText = this.add
      .text(200, 430, `Exit to Home in ${counter}`, {
        fontSize: "20px",
        fontFamily: "Space Grotesk",
        color: "#ffffff",
        align: "center",
      })
      .setOrigin(0.5, 0.5);

    this.time.addEvent({
      delay: 1000,
      callback: () => {
        if (counter > 0) {
          counter--;
          counterText.setText(`Exit to Home in ${counter}`);
        } else {
          this.scene.stop(`Round${this.registry.get('currentRound')}`)
          this.scene.start("Home");
          this.scene.stop("BattleFooter");
        }
      },
      loop: true,
    });

    const rematchButton = this.add.image(110, 485, "rematch");
    rematchButton.setInteractive();
    rematchButton.on("pointerdown", () => {
      this.scene.stop(`Round${this.registry.get('currentRound')}`)
      this.scene.start("Matching");
    });
    const nextMatchButton = this.add.image(290, 485, "nextmatch");
    nextMatchButton.setInteractive();
    nextMatchButton.on("pointerdown", () => {
      this.scene.stop(`Round${this.registry.get('currentRound')}`)
      this.scene.start("Matching");
    });
  },
  update: function () {},
};

export default GridLocked;
