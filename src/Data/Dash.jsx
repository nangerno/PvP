const Dash = {
    key: "Dash",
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
      const leaderBoardButton = this.add.image(380, 40, "leaderBoardIcon");
      leaderBoardButton.setInteractive();
      leaderBoardButton.on('pointerdown', () => {
        this.scene.start("LeaderBoard");
      })
      this.add.image(100, 140, "totalPlayedGameCard");
      this.add
      .text(30, 100, "Total games played", {
        fontSize: "15px",
        fontFamily: "Arial",
        color: "#ffffff",
        align: "center",
      })
      this.add
      .text(30, 150, "100,000", {
        fontSize: "18px",
        fontFamily: "Arial",
        color: "#ffffff",
        align: "center",
      })
      this.add.image(150, 160, "gameController");
      this.add.image(300, 140, "totalUserCard");
      this.add
      .text(240, 100, "Total Users", {
        fontSize: "15px",
        fontFamily: "Arial",
        color: "#ffffff",
        align: "center",
      })
      this.add
      .text(240, 150, "25,000", {
        fontSize: "18px",
        fontFamily: "Arial",
        color: "#ffffff",
        align: "center",
      })
      this.add.image(360, 160, "userIcon");

      this.add.image(200, 310, "dashCard");
      this.add
      .text(70, 230, "Total bet amount from all games", {
        fontSize: "18px",
        fontFamily: "Arial",
        color: "#ffffff",
        align: "center",
      })
      this.add
      .text(130, 300, "100,000,000 TLY", {
        fontSize: "20px",
        fontFamily: "Arial",
        color: "#ffffff",
        align: "center",
      })
      this.add.image(200, 520, "dashCard");
      this.add
      .text(70, 440, "Total fees amount from all games", {
        fontSize: "18px",
        fontFamily: "Arial",
        color: "#ffffff",
        align: "center",
      })
      this.add
      .text(130, 510, "100,000,000 TLY", {
        fontSize: "20px",
        fontFamily: "Arial",
        color: "#ffffff",
        align: "center",
      })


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
        .image(x, y, (i==1)?`highlighted${i + 1}`:`menu${i + 1}`)
        .setDisplaySize(iconWidth, iconWidth);
      icon.setInteractive();
      icon.on("pointerdown", () => {
        console.log(`menu ${i + 1} clicked!`);
        if(i==0) this.scene.start("Home");
        if(i==1) this.scene.start("Dash");
      });
      menuContainer.add(icon);
    }
    }
  };
  
  export default Dash;
  