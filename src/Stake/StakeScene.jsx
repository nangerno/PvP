const StakeScene = {
  key: "StakeScene",
  preload: function () {
    const assets = [
      "bg",
      "card",
      "menu",
      "menu1",
      "menu2",
      "menu3",
      "menu4",
      "menu5",
      "highlighted1",
      "highlighted2",
      "highlighted3",
      "match-bg",
      "logo-background",
      "logo",
      "progressbar",
      "confirmbutton",
      "player1",
      "depositLogo",
      "copyIcon",
      "depositCardHeader",
      "depositCardBg",
      "depositCardLogo",
      "depositButton",
      "depositTabs",
      "depositQR",
      "ArrowClockwise",
      "blueButtonBg",
      "whiteButtonBg",
      "StakeBg",
      "databg",
      "leaderBoardIcon",
      "filterIcon",
      "moreIcon",
    ];
    assets.forEach((asset) => this.load.image(asset, `${asset}.png`));
  },
  create: function () {
    const Bg = this.add.image(200, 400, "databg");
    Bg.setDisplaySize(this.cameras.main.width, this.cameras.main.height);
    this.add
      .text(130, 40, "Gridlock Stake", {
        fontSize: "30px",
        fontFamily: "Space Grotesk",
        color: "#ffffff",
        align: "center",
      })
      .setOrigin(0.5, 0.5);
    const moreButton = this.add.image(380, 40, "moreIcon");
    moreButton.setInteractive();
    moreButton.on("pointerdown", () => {});

    this.scene.launch("StakeCard");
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
        .image(x, y, i == 2 ? `highlighted${i + 1}` : `menu${i + 1}`)
        .setDisplaySize(iconWidth, iconWidth);
      icon.setInteractive();
      icon.on("pointerdown", () => {
        console.log(`menu ${i + 1} clicked!`);
        if (i == 0) {
          this.scene.stop("StakeCard");
          this.scene.stop("Staking");
          this.scene.stop("Success");
          this.scene.stop("Failed");
          this.scene.stop("OverviewScene");
          this.scene.start("Deposit");
        } else if (i == 1) {
          this.scene.stop("StakeCard");
          this.scene.stop("Staking");
          this.scene.stop("Success");
          this.scene.stop("Failed");
          this.scene.stop("OverviewScene");
          this.scene.start("DataScene");
        } else if (i == 2) {
          return;
        } else if (i == 3) {
          this.scene.stop("StakeCard");
          this.scene.stop("Staking");
          this.scene.stop("Success");
          this.scene.stop("Failed");
          this.scene.stop("OverviewScene");
          this.scene.start("FriendScene");
        } else if (i == 4) {
          this.scene.stop("StakeCard");
          this.scene.stop("Staking");
          this.scene.stop("Success");
          this.scene.stop("Failed");
          this.scene.stop("OverviewScene");
          this.scene.start("ProfileScene");
        } 
      });
      menuContainer.add(icon);
    }
  },
};

export default StakeScene;
