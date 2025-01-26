const MatchingFound = {
  key: "MatchingFound",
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
    ];
    assets.forEach((asset) => this.load.image(asset, `${asset}.png`));

    this.load.spritesheet("home-background", "home-background.png", {
      frameWidth: 5760 / 6,
      frameHeight: 5400 / 10,
    });
    this.load.image("player1", "player1.png");
  },
  create: function () {
    const Bg = this.add.image(200, 400, "bg");
    Bg.setDisplaySize(this.cameras.main.width, this.cameras.main.height);

    this.add.image(200, 70, "logo-background");
    const logo = this.add.image(200, 40, "logo");
    logo.setScale(0.3);
    this.add
      .text(200, 90, "Keep The Stakes Wild", {
        fontSize: "16px",
        fontFamily: "Arial",
        color: "#ffd04a",
        align: "center",
      })
      .setOrigin(0.5, 0.5);
      
    this.add.image(200, 400, "progressbar");
    this.add
      .text(200, 380, "Match found!", {
        fontSize: "28px",
        fontFamily: "Arial",
        color: "#ffffff",
        align: "center",
      })
      .setOrigin(0.5, 0.5);
    this.add
      .text(200, 400, "10,000 TLY - Match method", {
        fontSize: "12px",
        fontFamily: "Arial",
        color: "#ffffff",
        align: "center",
      })
      .setOrigin(0.5, 0.5);

    const player1 = this.add.image(200, 425, "player1");
    this.add
      .text(200, 450, "Mark Miles", {
        fontSize: "12px",
        fontFamily: "Arial",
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
          this.scene.start("SelectWager");
          this.time.removeAllEvents();
        }
      },
    });

    const ConfirmButton = this.add.image(200, 500, "confirmbutton");
    ConfirmButton.setInteractive();
    ConfirmButton.on("pointerdown", () => {
      console.log("confirmbutton clicked");
      this.scene.start("StartGame");
    });
    ConfirmButton.on("pointerover", () => {
      console.log("confirmbutton overed");
    });
    ConfirmButton.on("pointerout", () => {
      console.log("confirmbutton hoverout");
    });

    const RejectText = this.add.text(200, 540, "Reject", {
      fontSize: "18px",
      fontFamily: "Arial",
      color: "#ffffff",
      align: "center",
    });
    RejectText.setOrigin(0.5, 0.5);
    RejectText.setInteractive();
    RejectText.on("pointerdown", () => {
      this.scene.start("SelectWager");
    });
    RejectText.on("pointerover", () => {
      console.log("RejectText overed");
    });
    RejectText.on("pointerout", () => {
      console.log("RejectText hoverout");
    });

    // Main menu
    const menuBackground = this.add.image(200, 770, "menu");
    menuBackground.setDisplaySize(this.cameras.main.width + 50, 150);
    const menuContainer = this.add.container(200, 770);
    const iconWidth = 64;
    const totalIcons = 5;
    const spacing =
      (this.cameras.main.width - totalIcons * iconWidth) / (totalIcons + 1);

    for (let i = 0; i < totalIcons; i++) {
      const x =
        -this.cameras.main.width / 2 +
        spacing +
        i * (iconWidth + spacing) +
        iconWidth / 2;
      const y = -10;
      const icon = this.add
        .image(x, y, `menu${i + 1}`)
        .setDisplaySize(iconWidth, iconWidth);
      icon.setInteractive();
      icon.on("pointerdown", () => {
        console.log(`menu ${i + 1} clicked!`);
      });
      menuContainer.add(icon);
    }

  },
  update: function () {},
};

export default MatchingFound;
