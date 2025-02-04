import socket from "../socket";

const MatchingFound = {
  key: "MatchingFound",
  preload: function () {
    // this.load.setPath("assets");
    const assets = [
      "progressbar",
      "confirmbutton",
      "player1",
    ];
    assets.forEach((asset) => this.load.image(asset, `${asset}.png`));
    this.load.image("player1", "player1.png");
  },
  create: function () {

    this.add.image(200, 400, "progressbar");
    this.add
      .text(200, 380, "Match found!", {
        fontSize: "28px",
        fontFamily: "Space Grotesk",
        color: "#ffffff",
        align: "center",
      })
      .setOrigin(0.5, 0.5);
    this.add
      .text(200, 400, "10,000 TLY - Match method", {
        fontSize: "12px",
        fontFamily: "Space Grotesk",
        color: "#ffffff",
        align: "center",
      })
      .setOrigin(0.5, 0.5);

    this.add.image(200, 425, "player1");
    this.add
      .text(200, 450, "Mark Miles", {
        fontSize: "12px",
        fontFamily: "Space Grotesk",
        color: "#ffffff",
        align: "center",
      })
      .setOrigin(0.5, 0.5);
    const centerX = 200;
    const centerY = 400;
    const radius = 110;

    const progressBackground = this.add.graphics();
    progressBackground.lineStyle(20, 0xd9d9d9);
    progressBackground.strokeCircle(centerX, centerY, radius);

    const progressBar = this.add.graphics();
    let progress = 0;
    this.time.addEvent({
      delay: 100,
      repeat: 100,
      callback: () => {
        progress += 1;
        progressBar.clear();
        progressBar.lineStyle(18, 0x12bbcb);
        progressBar.beginPath();
        progressBar.arc(
          centerX,
          centerY,
          radius,
          Phaser.Math.DegToRad(90),
          Phaser.Math.DegToRad(90 + progress * 3.6),
          false
        );
        progressBar.strokePath();
        if (progress >= 100) {
          this.scene.start("DepositedCard");
          this.time.removeAllEvents();
        }
      },
    });

    const ConfirmButton = this.add.image(200, 500, "confirmbutton");
    ConfirmButton.setInteractive();
    ConfirmButton.on("pointerdown", () => {
      console.log("confirmbutton clicked");
      
      this.time.delayedCall(2000, () => {
        socket.emit('confirm_to_start');
      });
    });
    ConfirmButton.on("pointerover", () => {
      console.log("confirmbutton overed");
    });
    ConfirmButton.on("pointerout", () => {
      console.log("confirmbutton hoverout");
    });

    const RejectText = this.add.text(200, 540, "Reject", {
      fontSize: "18px",
      fontFamily: "Space Grotesk",
      color: "#ffffff",
      align: "center",
    });
    RejectText.setOrigin(0.5, 0.5);
    RejectText.setInteractive();
    RejectText.on("pointerdown", () => {
      this.scene.start("Home");
    });
    RejectText.on("pointerover", () => {
      console.log("RejectText overed");
    });
    RejectText.on("pointerout", () => {
      console.log("RejectText hoverout");
    });

    socket.on("game_start", () => {
      this.time.delayedCall(1000, () => {
        this.scene.start("StartGame");
      });
    });
  },
  update: function () {},
};

export default MatchingFound;
