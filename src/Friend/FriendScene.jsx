const FriendScene = {
  key: "FriendScene",
  preload: function () {
    const assets = [
      "bg",
      "card",
      "match-bg",
      "logo-background",
      "logo",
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
      "roundtrap",
      "roundmystery",
      "databg",
      "leaderBoardIcon",
      "moreIcon",
      "totalPlayedGameCard",
      "totalUserCard",
      "totalUserCard (2)",
      "gameController",
      "userIcon",
      "dashCard",
      "highlighted2",
      "dashboardIcon",
      "highlighted4",
      "ReferralCard",
      "Sword",
      "ExpandedCard",
    ];
    assets.forEach((asset) => this.load.image(asset, `${asset}.png`));
  },
  create: function () {

    this.scene.launch('FriendSceneBg');  
    this.scene.launch("ReferralCard");

    const minScrollY = -200;
    const maxScrollY = 200;

    this.input.on("wheel", (pointer, gameObjects, deltaX, deltaY, deltaZ) => {
      
      const referralScene = this.scene.get("ExpandedCard");
      if(!referralScene) return;

      const referralCamera = referralScene.cameras.main;
      if(!referralCamera) return;
      
      let moveDistance = deltaY > 0 ? 50 : -50;
      let newReferralY = Phaser.Math.Clamp(
        referralCamera.scrollY + moveDistance,
        minScrollY,
        maxScrollY
      );
      this.tweens.add({
        targets: referralCamera,
        props: { scrollY: newReferralY },
        duration: 200,
        ease: "Power2",
      });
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
        .image(x, y, i == 3 ? `highlighted${i + 1}` : `menu${i + 1}`)
        .setDisplaySize(iconWidth, iconWidth);
      icon.setInteractive();
      icon.on("pointerdown", () => {
        if (i == 0) {
          this.scene.stop("FriendScene");
          this.scene.stop("ReferralCard");
          this.scene.stop("ExpandedCard");
          this.scene.stop("FriendSceneBg");
          this.scene.start("Home");
        }
        else if (i == 1) {
          this.scene.stop("FriendScene");
          this.scene.stop("ReferralCard");
          this.scene.stop("ExpandedCard");
          this.scene.stop("FriendSceneBg");
          this.scene.start("DataScene");
        } else if (i == 2) {
          this.scene.stop("FriendScene");
          this.scene.stop("ReferralCard");
          this.scene.stop("ExpandedCard");
          this.scene.stop("FriendSceneBg");
          this.scene.start("StakeScene");
        } else if (i == 3) return;
        else if (i == 4) {
          this.scene.stop("FriendScene");
          this.scene.stop("ReferralCard");
          this.scene.stop("ExpandedCard");
          this.scene.stop("FriendSceneBg");
          this.scene.start("ProfileScene");
        }
      });
      menuContainer.add(icon);
    }
  },
};

export default FriendScene;
