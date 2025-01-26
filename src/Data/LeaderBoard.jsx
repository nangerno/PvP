const LeaderBoard = {
    key: "LeaderBoard",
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
        "dashboardIcon",
        "totalPlayedGameCard",
        "totalUserCard",
        "totalUserCard (2)",
        "gameController",
        "userIcon",
        "dashCard",
        "highlighted2",
        "leaderboardCard",
        "filterIcon",
        "vectorIcon",
        "tableHeader",
        "tableRow",
        "highlightedRow",
      ];
      assets.forEach((asset) => this.load.image(asset, `${asset}.png`));
    },
    create: function () {
      const Bg = this.add.image(200, 400, "databg");
      Bg.setDisplaySize(this.cameras.main.width, this.cameras.main.height);
      this.add
      .text(100, 40, "Gridlock Data", {
        fontSize: "30px",
        fontFamily: "Arial",
        color: "#ffffff",
        align: "center",
      })
      .setOrigin(0.5, 0.5);
      const dashButton = this.add.image(380, 40, "dashboardIcon");
      dashButton.setInteractive();
      dashButton.on('pointerdown', () => {
        this.scene.start("Dash");
      })
      this.add.image(200, 400, "leaderboardCard");
      const filterButton = this.add.image(340, 160, "filterIcon");
      const vectorButton = this.add.image(310, 160, "vectorIcon");
      this.add
      .text(130, 160, "Gridlock leaderboard", {
        fontSize: "18px",
        fontFamily: "Arial",
        color: "#ffffff",
        align: "center",
      })
      .setOrigin(0.5, 0.5);
    this.add.image(200, 210, "tableHeader");
    this.add
      .text(70, 210, "Rank", {
        fontSize: "15px",
        fontFamily: "Arial",
        color: "#ffffff",
        align: "center",
      })
      .setOrigin(0.5, 0.5);
      this.add
      .text(160, 210, "Username", {
        fontSize: "15px",
        fontFamily: "Arial",
        color: "#ffffff",
        align: "center",
      })
      .setOrigin(0.5, 0.5);
      this.add
      .text(310, 210, "Total points", {
        fontSize: "15px",
        fontFamily: "Arial",
        color: "#ffffff",
        align: "center",
      })
      .setOrigin(0.5, 0.5);
    for(let i=0;i<7;i++) {
        this.add.image(200, 260 + i*50, "tableRow");
        this.add
        .text(60, 260 + i*50, i+1, {
          fontSize: "13px",
          fontFamily: "Arial",
          color: "#ffffff",
          align: "center",
        })
        .setOrigin(0.5, 0.5);
        this.add
        .text(190, 260 + i*50, "Example  long name...", {
          fontSize: "13px",
          fontFamily: "Arial",
          color: "#ffffff",
          align: "center",
        })
        .setOrigin(0.5, 0.5);
        this.add
        .text(320, 260 + i*50, "120,000", {
          fontSize: "13px",
          fontFamily: "Arial",
          color: "#ffffff",
          align: "center",
        })
        .setOrigin(0.5, 0.5);
    }
    this.add.image(200, 608, "highlightedRow");
    this.add
    .text(70, 608, "999,999", {
      fontSize: "13px",
      fontFamily: "Arial",
      color: "#ffffff",
      align: "center",
    })
    .setOrigin(0.5, 0.5);
    this.add
    .text(190, 608, "You", {
      fontSize: "13px",
      fontFamily: "Arial",
      color: "#ffffff",
      align: "center",
    })
    .setOrigin(0.5, 0.5);
    this.add
    .text(320, 608, "100", {
      fontSize: "13px",
      fontFamily: "Arial",
      color: "#ffffff",
      align: "center",
    })
    .setOrigin(0.5, 0.5);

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
  
  export default LeaderBoard;
  