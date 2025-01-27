const DataScene = {
  key: "DataScene",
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
      "totalPlayedGameCard",
      "totalUserCard",
      "totalUserCard (2)",
      "gameController",
      "userIcon",
      "dashCard",
      "highlighted2",
      "dashboardIcon",
    ];
    assets.forEach((asset) => this.load.image(asset, `${asset}.png`));
  },
  create: function () {
    const Bg = this.add.image(200, 400, "databg");
    Bg.setDisplaySize(this.cameras.main.width, this.cameras.main.height);
    this.add
      .text(110, 40, "Gridlock Data", {
        fontSize: "30px",
        fontFamily: "Arial",
        color: "#ffffff",
        align: "center",
      })
      .setOrigin(0.5, 0.5);

    this.scene.launch("Dash");

    let clicked = false
    const leaderBoardButton = this.add.image(380, 40, "leaderBoardIcon");
    leaderBoardButton.setInteractive();
    leaderBoardButton.on("pointerdown", () => {
        clicked = !clicked;
        if(clicked) {
            leaderBoardButton.setTexture("dashboardIcon");
            this.scene.stop("Dash");
            this.scene.launch("LeaderBoard");
        } else {
            leaderBoardButton.setTexture("leaderBoardIcon");
            this.scene.stop("LeaderBoard");
            this.scene.launch("Dash");
        }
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
        .image(x, y, i == 1 ? `highlighted${i + 1}` : `menu${i + 1}`)
        .setDisplaySize(iconWidth, iconWidth);
      icon.setInteractive();
      icon.on("pointerdown", () => {
        console.log(`menu ${i + 1} clicked!`);
        if (i == 0) this.scene.start("Home");
        else if (i == 1) this.scene.launch("DataScene");
        else if (i == 2) {
            this.scene.stop("Dash");
            this.scene.stop("leaderBoard");
            this.scene.stop("DataScene");
            this.scene.start("StakeScene");
        }
        else if (i == 3) {
            this.scene.stop("Dash");
            this.scene.stop("leaderBoard");
            this.scene.stop("DataScene");
            this.scene.start("FriendScene");
        } else if (i == 4) {
            this.scene.stop("Dash");
            this.scene.stop("leaderBoard");
            this.scene.stop("DataScene");
            this.scene.start("ProfileScene");
        }
      });
      menuContainer.add(icon);
    }
  },
};

export default DataScene;
