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
    for (let i = 0; i < 7; i++) {
      this.add.image(200, 260 + i * 50, "tableRow");
      this.add
        .text(60, 260 + i * 50, i + 1, {
          fontSize: "13px",
          fontFamily: "Arial",
          color: "#ffffff",
          align: "center",
        })
        .setOrigin(0.5, 0.5);
      this.add
        .text(190, 260 + i * 50, "Example  long name...", {
          fontSize: "13px",
          fontFamily: "Arial",
          color: "#ffffff",
          align: "center",
        })
        .setOrigin(0.5, 0.5);
      this.add
        .text(320, 260 + i * 50, "120,000", {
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
  },
};

export default LeaderBoard;
