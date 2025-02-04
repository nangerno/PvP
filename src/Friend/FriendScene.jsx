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
      "abilityButton1",
      "abilityButton2",
      "abilityButton3",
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
    const Bg = this.add.image(200, 400, "databg");
    Bg.setDisplaySize(this.cameras.main.width, this.cameras.main.height);
    this.add
      .text(130, 40, "Gridlock Referral", {
        fontSize: "30px",
        fontFamily: "Space Grotesk",
        color: "#ffffff",
        align: "center",
      })
      .setOrigin(0.5, 0.5);

    
      
      this.scene.launch("ReferralCard");
      const referralScene = this.scene.get("ExpandedCard");
      if (!referralScene) {
        console.error("ReferralCard scene not found!");
        return;
      }
      
      const referralCamera = referralScene.cameras.main;
      if (!referralCamera) {
        console.error("ReferralCard scene's camera not found!");
        return;
      }
      
      const minY = 0;
      const maxY = 300;
      
      this.input.mouse.wheelCallback = (event) => {
        let moveDistance = 0;
        if (event.deltaY < 0) {
          moveDistance = -50;
        } else if (event.deltaY > 0) {
          moveDistance = 50;
        }
      
       
        let newY = Phaser.Math.Clamp(referralCamera.y + moveDistance, minY, maxY);
    
        this.tweens.add({
          targets: referralCamera,
          y: newY,
          duration: 200,
          ease: "Power2",
        });
      };
      
      // window.addEventListener("wheel", (event) => {
      //   this.input.mouse.wheelCallback(event);
      // });
      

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
        console.log(`menu ${i + 1} clicked!`);
        if (i == 0) this.scene.start("Home");
        else if (i == 1) {
          this.scene.stop("FriendScene");
          this.scene.stop("ReferralCard");
          this.scene.start("DataScene");
        } else if (i == 2) {
          this.scene.stop("FriendScene");
          this.scene.stop("ReferralCard");
          this.scene.start("StakeScene");
        } else if (i == 3) return;
        else if (i == 4) {
          this.scene.stop("FriendScene");
          this.scene.stop("ReferralCard");
          this.scene.start("ProfileScene");
        }
      });
      menuContainer.add(icon);
    }
  },
};

export default FriendScene;
