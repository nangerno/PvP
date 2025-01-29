const WaitingRoomCard = {
    key: "WaitingRoomCard",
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
        "PlaceWager",
        "WaitingRoomCard",
        "arrowleft",
        "filterIcon",
        "BattleButton",
        "tableRow",

      ];
      assets.forEach((asset) => this.load.image(asset, `${asset}.png`));
    },
    create: function () {
      this.add.image(200, 400, "WaitingRoomCard");
      const prevButton = this.add.image(50, 200, "arrowleft");
      this.add.image(350, 200, "filterIcon");
      this.add.text(200, 200, "Waiting Room", {
        fontSize: "24px",
        fontFamily: "Space Grotesk",
        color: "#ffffff",
        align: "center",
      }).setOrigin(0.5, 0.5);
      prevButton.setInteractive();
      prevButton.on("pointerdown", () => {
        this.scene.stop("WaitingRoomCard");
        this.scene.launch("DepositedCard");
      })
      // Battle Row
      this.add.image(200, 260, "tableRow");
      this.add.text(95, 250, "17 mins ago", {
        fontSize: "14px",
        fontFamily: "Space Grotesk",
        color: "#ffffff",
        align: "center",
      }).setOrigin(0.5, 0.5);
      this.add.text(100, 270, "10,000 TLY", {
        fontSize: "18px",
        fontFamily: "Space Grotesk",
        color: "#ffffff",
        align: "center",
      }).setOrigin(0.5, 0.5);
      this.add.image(180, 260, "player1");
      const battleButton1 = this.add.image(285, 260, "BattleButton");
      battleButton1.setInteractive();
      battleButton1.on("pointerdown", () => {
        this.scene.stop("WaitingRoomCard");
        this.scene.start("Matching");
      })

      this.add.image(200, 310, "tableRow");
      this.add.text(95, 300, "8 mins ago", {
        fontSize: "14px",
        fontFamily: "Space Grotesk",
        color: "#ffffff",
        align: "center",
      }).setOrigin(0.5, 0.5);
      this.add.text(100, 320, "25,000 TLY", {
        fontSize: "18px",
        fontFamily: "Space Grotesk",
        color: "#ffffff",
        align: "center",
      }).setOrigin(0.5, 0.5);
      this.add.image(180, 310, "player1");
      const battleButton2 = this.add.image(285, 310, "BattleButton");
      battleButton2.setInteractive();
      battleButton2.on("pointerdown", () => {
        this.scene.stop("WaitingRoomCard");
        this.scene.start("Matching");
      })
    },
  };
  
  export default WaitingRoomCard;
  