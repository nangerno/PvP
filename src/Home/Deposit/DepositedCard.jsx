import socket from "../../socket";

const DepositedCard = {
    key: "DepositedCard",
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
        "placeWagerButton",
        "depositedCardBg",
        "depositedButton",
        "Book",
        "HandCoins",
        "Robot",
      ];
      assets.forEach((asset) => this.load.image(asset, `${asset}.png`));
    },
    create: function () {
      
      this.add.image(130, 170, "depositLogo");
      this.add.text(160, 150, "GRIDLOCK", {
        fontSize: "24px",
        fontFamily: "Space Grotesk",
        color: "#ffffff",
        align: "center",
      });
      this.add.text(160, 180, `User ID: ${this.registry.get("userID")}`, {
        fontSize: "13px",
        fontFamily: "Space Grotesk",
        color: "#ffffff",
        align: "center",
      });
      this.add.image(285, 185, "copyIcon");
  
      // Deposit Card
  
      this.add.image(200, 400, "depositedCardBg");
      this.add.image(70, 260, "depositCardLogo");
      this.add.text(110, 240, this.registry.get("userName"), {
        fontSize: "18px",
        fontFamily: "Space Grotesk",
        color: "#ffffff",
        align: "center",
      });
      this.add.text(110, 260, "0 TLY", {
        fontSize: "22px",
        fontFamily: "Space Grotesk",
        color: "#ffffff",
        align: "center",
      });
      this.add.image(300, 260, "ArrowClockwise");
      this.add.image(340, 260, "player1");
      
      const placeWagerButton = this.add.image(200, 340, "placeWagerButton");
      placeWagerButton.setInteractive();
      placeWagerButton.on("pointerdown", () => {
        this.registry.set("isRedBot", false);
        this.scene.stop("DepositedCard");
        this.scene.start("SelectWager");
      })
      const wagerButton = this.add.image(200, 400, "depositedButton");
      this.add.image(120, 400, "depositCardLogo").setScale(0.5)
      this.add.text(220, 400, "Wager: 10,000 TLY", {
        fontSize: "18px",
        fontFamily: "Space Grotesk",
        color: "#ffffff",
        align: "center",
      }).setOrigin(0.5, 0.5);

      wagerButton.setInteractive();
      wagerButton.on("pointerdown", () => {
        this.scene.stop("DepositedCard");
        this.scene.launch("AcceptWager");
      })
      const waitingRoomButton = this.add.image(200, 460, "depositedButton");
      this.add.image(120, 460, "HandCoins");
      this.add.text(220, 460, "Waiting Room | 3", {
        fontSize: "18px",
        fontFamily: "Space Grotesk",
        color: "#ffffff",
        align: "center",
      }).setOrigin(0.5, 0.5);
      waitingRoomButton.setInteractive();
      waitingRoomButton.on("pointerdown", () => {
        this.scene.stop("DepositedCard");
        this.scene.launch("WaitingRoomCard");
      });
      const guideButton = this.add.image(110, 520, "whiteButtonBg");
      this.add.image(80, 520, "Book");
      this.add.text(120, 520, "Guide", {
        fontSize: "18px",
        fontFamily: "Space Grotesk",
        color: "#ffffff",
        align: "center",
      }).setOrigin(0.5, 0.5);
      guideButton.setInteractive();
      guideButton.on('pointerdown', () => {
        this.scene.start("GuideScene");
      })
      const playAIButton = this.add.image(290, 520, "whiteButtonBg");
      this.add.image(260, 520, "Robot");
      this.add.text(300, 520, "Vs AI", {
        fontSize: "18px",
        fontFamily: "Space Grotesk",
        color: "#ffffff",
        align: "center",
      }).setOrigin(0.5, 0.5);
      playAIButton.setInteractive();
      playAIButton.on("pointerdown", () => {
        this.scene.stop("DepositedCard");
        this.registry.set("isRedBot", true);
        this.scene.start("StartGame");
      })
    },
  };
  
  export default DepositedCard;
  