const Dash = {
  key: "Dash",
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
    this.add.image(100, 140, "totalPlayedGameCard");
    this.add.text(30, 100, "Total games played", {
      fontSize: "15px",
      fontFamily: "Space Grotesk",
      color: "#ffffff",
      align: "center",
    });
    this.add.text(30, 150, "100,000", {
      fontSize: "18px",
      fontFamily: "Space Grotesk",
      color: "#ffffff",
      align: "center",
    });
    this.add.image(150, 160, "gameController");
    this.add.image(300, 140, "totalUserCard");
    this.add.text(240, 100, "Total Users", {
      fontSize: "15px",
      fontFamily: "Space Grotesk",
      color: "#ffffff",
      align: "center",
    });
    this.add.text(240, 150, "25,000", {
      fontSize: "18px",
      fontFamily: "Space Grotesk",
      color: "#ffffff",
      align: "center",
    });
    this.add.image(360, 160, "userIcon");

    this.add.image(200, 310, "dashCard");
    this.add.text(70, 230, "Total bet amount from all games", {
      fontSize: "18px",
      fontFamily: "Space Grotesk",
      color: "#ffffff",
      align: "center",
    });
    this.add.text(130, 300, "100,000,000 TLY", {
      fontSize: "20px",
      fontFamily: "Space Grotesk",
      color: "#ffffff",
      align: "center",
    });
    this.add.image(200, 520, "dashCard");
    this.add.text(70, 440, "Total fees amount from all games", {
      fontSize: "18px",
      fontFamily: "Space Grotesk",
      color: "#ffffff",
      align: "center",
    });
    this.add.text(130, 510, "100,000,000 TLY", {
      fontSize: "20px",
      fontFamily: "Space Grotesk",
      color: "#ffffff",
      align: "center",
    });
  },
};

export default Dash;
