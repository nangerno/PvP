const ReferralCard = {
    key: "ReferralCard",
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
        "AddressBookTabs",
        "inviteButton",
        "roadMap",
        "InsertIcon",
        "friendIcon",
        "ExpandedCard",
        "inviteIcon",
      ];
      assets.forEach((asset) => this.load.image(asset, `${asset}.png`));
    },
    create: function () {
      this.add.image(200, 400, "ReferralCard");
      this.add.image(60, 190, "AddressBookTabs");
      this.add
        .text(135, 190, "Total friends:", {
          fontSize: "20px",
          fontFamily: "Space Grotesk",
          color: "#ffffff",
          align: "center",
        })
        .setOrigin(0.5, 0.5);
        this.add
        .text(350, 190, "0", {
          fontSize: "20px",
          fontFamily: "Space Grotesk",
          color: "#ffffff",
          align: "center",
        })
        .setOrigin(0.5, 0.5);
      this.add
        .text(145, 230, "Earn exciting rewards for each", {
          fontSize: "14px",
          fontFamily: "Space Grotesk",
          color: "#ffffff",
          align: "center",
        })
        .setOrigin(0.5, 0.5);
        this.add
        .text(118, 250, "milestones you reach!", {
          fontSize: "14px",
          fontFamily: "Space Grotesk",
          color: "#ffffff",
          align: "center",
        })
        .setOrigin(0.5, 0.5);
        const inviteButton = this.add.image(300, 240, "inviteButton");
        inviteButton.setInteractive();
        inviteButton.on("pointerdown", () => {
          this.scene.stop("ReferralCard");
          this.scene.launch("ExpandedCard");
        })
        this.add.image(200, 450, "roadMap");
        this.add.image(120, 350, "InsertIcon");
        this.add.image(320, 420, "inviteIcon");
        this.add
        .text(270, 410, "3 friends", {
          fontSize: "10px",
          fontFamily: "Space Grotesk",
          color: "#12BBCB",
          align: "center",
        })
        .setOrigin(0.5, 0.5);
        this.add
        .text(255, 425, "Coming Soon", {
          fontSize: "12px",
          fontFamily: "Space Grotesk",
          color: "#ffffff",
          align: "center",
        })
        .setOrigin(0.5, 0.5);
        this.add.image(70, 490, "inviteIcon");
        this.add
        .text(120, 480, "5 friends", {
          fontSize: "10px",
          fontFamily: "Space Grotesk",
          color: "#12BBCB",
          align: "center",
        })
        .setOrigin(0.5, 0.5);
        this.add
        .text(135, 495, "Coming Soon", {
          fontSize: "12px",
          fontFamily: "Space Grotesk",
          color: "#ffffff",
          align: "center",
        })
        .setOrigin(0.5, 0.5);
        this.add.image(320, 560, "inviteIcon");
        this.add
        .text(270, 550, "9 friends", {
          fontSize: "10px",
          fontFamily: "Space Grotesk",
          color: "#12BBCB",
          align: "center",
        })
        .setOrigin(0.5, 0.5);
        this.add
        .text(255, 565, "Coming Soon", {
          fontSize: "12px",
          fontFamily: "Space Grotesk",
          color: "#ffffff",
          align: "center",
        })
        .setOrigin(0.5, 0.5);

    },
  };
  
  export default ReferralCard;
  