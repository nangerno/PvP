const Staking = {
  key: "Staking",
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
      "highlighted2",
      "highlighted3",
      "selectwagertext",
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
      "StakeBg",
      "databg",
      "leaderBoardIcon",
      "filterIcon",
      "moreIcon",
      "question",
      "stakingCard",
      "StakingCardBg",
      "arrowleft",
      "TLY",
      "TLYLP",
      "tokenPriceBg",
      "Tabs",
      "Faders",
      "activeContinueButton",
      "disactiveContinueButton",
      "stakeButtonBg",
      "disableButtonBg",
    ];
    assets.forEach((asset) => this.load.image(asset, `${asset}.png`));
  },
  create: function () {
    this.add.image(200, 400, "stakingCard");
    this.add.image(200, 440, "StakingCardBg");
    this.add
      .text(200, 200, "Staking", {
        fontSize: "24px",
        fontFamily: "Arial",
        color: "#ffffff",
        align: "center",
      })
      .setOrigin(0.5, 0.5);
    const beforeButton = this.add.image(50, 200, "arrowleft");
    beforeButton.setInteractive();
    beforeButton.on("pointerdown", () => {
      this.scene.stop("Staking");
      this.scene.start("StakeScene");
    });
    const filterButton = this.add.image(350, 200, "question");
    this.add
      .text(200, 240, "Select staking details", {
        fontSize: "20px",
        fontFamily: "Arial",
        color: "#ffffff",
        align: "center",
      })
      .setOrigin(0.5, 0.5);

    let isTLY = false;

    const button = this.add.sprite(200, 270, "TLY").setInteractive();
    const updateButtonTexture = () => {
      button.setTexture(isTLY ? "TLY" : "TLYLP");
      TLY_Text.setColor(isTLY ? "#ffffff" : "rgba(255,255,255,0.5)");
      TLYLP_Text.setColor(!isTLY ? "#ffffff" : "rgba(255,255,255,0.5)");
    };

    const TLYLP_Text = this.add
      .text(160, 270, "TLY", {
        fontSize: "18px",
        fontFamily: "Arial",
        align: "center",
      })
      .setOrigin(0.5, 0.5);
    const TLY_Text = this.add
      .text(260, 270, "TLY LP", {
        fontSize: "18px",
        fontFamily: "Arial",
        align: "center",
      })
      .setOrigin(0.5, 0.5);
    updateButtonTexture();
    button.on("pointerdown", () => {
      isTLY = !isTLY;
      updateButtonTexture();
    });

    this.add
      .text(130, 310, isTLY ? "Add TLY" : "Add TLY LP Tokens", {
        fontSize: "18px",
        fontFamily: "Arial",
        align: "center",
      })
      .setOrigin(0.5, 0.5);
    this.add
      .text(310, 310, "Balance 0", {
        fontSize: "18px",
        fontFamily: "Arial",
        align: "center",
        color: "rgba(255, 255, 255, 0.5)",
      })
      .setOrigin(0.5, 0.5);
    let selectedIndex = null;
    const percentItem = ["25%", "50%", "75%", "Max"];
    const xStart = 100;
    const yStart = 340;
    const xOffset = 60;

    const textObjects = percentItem.map((value, index) => {
      const textObject = this.add
        .text(xStart + index * xOffset, yStart, value, {
          fontSize: "23px",
          fontFamily: "Arial",
          align: "center",
          color: "rgba(255, 255, 255, 0.5)",
        })
        .setOrigin(0.5, 0.5)
        .setInteractive();

      textObject.on("pointerdown", () => {
        if (selectedIndex !== null) {
          textObjects[selectedIndex].setColor("rgba(255, 255, 255, 0.5)");
        }
        selectedIndex = index;
        textObject.setColor("#ffffff");
      });
      return textObject;
    });

    this.add.image(200, 380, "tokenPriceBg");
    this.add
      .text(190, 370, isTLY ? "99,999 TLY" : "99,999 TLY LP", {
        fontSize: "23px",
        fontFamily: "Arial",
        align: "center",
        color: "rgba(255, 255, 255)",
      })
      .setOrigin(0.5, 0.5);
    this.add
      .text(160, 395, isTLY ? "~27.5 USD" : "~27.5 USD", {
        fontSize: "18px",
        fontFamily: "Arial",
        align: "center",
        color: "rgba(255, 255, 255, 0.5)",
      })
      .setOrigin(0.5, 0.5);

    this.add
      .text(100, 420, "Add duration", {
        fontSize: "18px",
        fontFamily: "Arial",
        align: "center",
      })
      .setOrigin(0.5, 0.5);
    this.add.image(200, 460, "Tabs");

    let selectedIndex1 = null;
    const durationItem = ["1w", "1m", "3m", "6m", "6m", "1y", ""];
    const xStart1 = 80;
    const yStart1 = 460;
    const xOffset1 = 40;

    const fadersImage = this.add.image(0, 0, "Faders");

    const textObjects1 = durationItem.map((value, index) => {
      const textObject = this.add
        .text(xStart1 + index * xOffset1, yStart1, value, {
          fontSize: "23px",
          fontFamily: "Arial",
          align: "center",
          color: "rgba(255, 255, 255, 0.5)",
        })
        .setOrigin(0.5, 0.5)
        .setInteractive();
      if (index == 6)
        fadersImage.setPosition(textObject.x, textObject.y).setVisible(true);
      textObject.on("pointerdown", () => {
        if (selectedIndex1 !== null) {
          if (index == 6) return;
          textObjects1[selectedIndex1].setColor("rgba(255, 255, 255, 0.5)");
        }

        selectedIndex1 = index;
        textObject.setColor("#ffffff");
      });

      return textObject;
    });

    const continueButton = this.add.image(200, 540, isTLY?"disableButtonBg":"stakeButtonBg");
    this.add
      .text(200, 540, "Continue", {
        fontSize: "18px",
        fontFamily: "Arial",
        align: "center",
      })
      .setOrigin(0.5, 0.5);
    continueButton.setInteractive();
    continueButton.on("pointerdown", () => {
      this.scene.stop("StakeCard");
      this.scene.stop("Staking");
      this.scene.launch("OverviewScene");
    })
  },
};

export default Staking;
