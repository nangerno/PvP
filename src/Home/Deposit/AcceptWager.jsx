const AcceptWager = {
    key: "AcceptWager",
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
        "PlaceWager"
      ];
      assets.forEach((asset) => this.load.image(asset, `${asset}.png`));
    },
    create: function () {
      this.add.image(200, 400, "PlaceWager");
      this.add.text(200, 270, "Accept Wager", {
        fontSize: "24px",
        fontFamily: "Space Grotesk",
        color: "#ffffff",
        align: "center",
      }).setOrigin(0.5, 0.5);
      this.add.text(200, 320, "You are about to place the following wager", {
        fontSize: "15px",
        fontFamily: "Space Grotesk",
        color: "#ffffff",
        align: "center",
      }).setOrigin(0.5, 0.5);
      this.add.text(200, 350, "Wager: 10,000 TLY", {
        fontSize: "18px",
        fontFamily: "Space Grotesk",
        color: "#ffffff",
        align: "center",
      }).setOrigin(0.5, 0.5);
      this.add.text(200, 370, "Tax: 2%", {
        fontSize: "18px",
        fontFamily: "Space Grotesk",
        color: "#ffffff",
        align: "center",
      }).setOrigin(0.5, 0.5);
      this.add.text(200, 400, "Wager will be valid for 30 minutes. No tax", {
        fontSize: "12px",
        fontFamily: "Space Grotesk",
        color: "#ffffff",
        align: "center",
      }).setOrigin(0.5, 0.5);
      this.add.text(200, 420, "will be levied if wager is not accepted", {
        fontSize: "12px",
        fontFamily: "Space Grotesk",
        color: "#ffffff",
        align: "center",
      }).setOrigin(0.5, 0.5);
      this.add.text(200, 450, "By confirming, you agree to the wager's terms, and the", {
        fontSize: "12px",
        fontFamily: "Space Grotesk",
        color: "#ffffff",
        align: "center",
      }).setOrigin(0.5, 0.5);
      this.add.text(200, 470, "specified amount will be deducted from your balance.", {
        fontSize: "12px",
        fontFamily: "Space Grotesk",
        color: "#ffffff",
        align: "center",
      }).setOrigin(0.5, 0.5);
      const declineButton = this.add.image(120, 520, "whiteButtonBg");
      this.add.text(120, 520, "Decline", {
        fontSize: "18px",
        fontFamily: "Space Grotesk",
        color: "#ffffff",
        align: "center",
      }).setOrigin(0.5, 0.5);
      declineButton.setInteractive();
      declineButton.on("pointerdown", () => {
        this.scene.stop("AcceptWager");
        this.scene.launch("DepositedCard");
      })
      const acceptButton = this.add.image(280, 520, "blueButtonBg");
      this.add.text(280, 520, "Accept", {
        fontSize: "18px",
        fontFamily: "Space Grotesk",
        color: "#ffffff",
        align: "center",
      }).setOrigin(0.5, 0.5);
      acceptButton.setInteractive();
      acceptButton.on("pointerdown", () => {
        this.scene.stop("AcceptWager");
        this.scene.launch("DepositedCard");
      })
    },
  };
  
  export default AcceptWager;
  