import { flushSync } from "react-dom";

const Staking = {
  key: "Staking",
  preload: function () {
    const assets = [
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
      "addDuration",
      "highlightedFaders",
    ];
    assets.forEach((asset) => this.load.image(asset, `${asset}.png`));
  },
  create: function () {
    this.add.image(200, 400, "stakingCard");
    this.add.image(200, 440, "StakingCardBg");
    this.add
      .text(200, 200, "Staking", {
        fontSize: "24px",
        fontFamily: "Space Grotesk",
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
        fontFamily: "Space Grotesk",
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
      addText.setText(isTLY ? "Add TLY LP Tokens" : "Add TLY Tokens");
      addText.setX(isTLY ? 130 : 120);
    };
    
    const TLYLP_Text = this.add
      .text(160, 270, "TLY", {
        fontSize: "18px",
        fontFamily: "Space Grotesk",
        align: "center",
      })
      .setOrigin(0.5, 0.5);
    
    const TLY_Text = this.add
      .text(260, 270, "TLY LP", {
        fontSize: "18px",
        fontFamily: "Space Grotesk",
        align: "center",
      })
      .setOrigin(0.5, 0.5);

    const addText = this.add
      .text(isTLY ? 130 : 120, 310, isTLY ? "Add TLY LP Tokens" : "Add TLY Tokens", {
        fontSize: "16px",
        fontFamily: "Space Grotesk",
        align: "center",
      })
      .setOrigin(0.5, 0.5);
    
    updateButtonTexture();
    
    button.on("pointerdown", () => {
      isTLY = !isTLY;
      updateButtonTexture();
    });
    
    this.add
      .text(310, 310, "Balance 0", {
        fontSize: "14px",
        fontFamily: "Space Grotesk",
        align: "center",
        color: "rgba(255, 255, 255, 0.5)",
      })
      .setOrigin(0.5, 0.5);

    const percentItem = ["25%", "50%", "75%", "Max"];
    const xCordList = [95, 165, 235, 305];
    const yStart = 340;

    const textObjects = percentItem.map((value, index) => {
      const textObject = this.add
        .text(xCordList[index], yStart, value, {
          fontSize: "21px",
          fontFamily: "Space Grotesk",
          align: "center",
          color: "rgba(255, 255, 255, 0.5)",
        })
        .setOrigin(0.5, 0.5)
        .setInteractive();

      textObject.on("pointerdown", () => {
        textObjects.forEach((obj) => {
          obj.setColor("rgba(255, 255, 255, 0.5)");
          obj.setShadow(0, 0, null, 0);
        });
        textObject.setColor("#ffffff");
        textObject.setShadow(2, 2, "#23CD75", 10);
      });
      return textObject;
    });

    this.add.image(200, 380, "tokenPriceBg");
    this.add
      .text(200, 370, isTLY ? "99,999 TLY" : "99,999 TLY LP", {
        fontSize: "24px",
        fontFamily: "Space Grotesk",
        align: "center",
        color: "rgba(255, 255, 255)",
      })
      .setOrigin(0.5, 0.5);
    this.add
      .text(150, 395, isTLY ? "~27.5 USD" : "~27.5 USD", {
        fontSize: "14px",
        fontFamily: "Space Grotesk",
        align: "center",
        color: "rgba(255, 255, 255, 0.5)",
      })
      .setOrigin(0.5, 0.5);

    this.add
      .text(110, 420, "Add duration", {
        fontSize: "16px",
        fontFamily: "Space Grotesk",
        align: "center",
      })
      .setOrigin(0.5, 0.5);

    this.add.image(200, 455, "Tabs");

    const fadersImage = this.add.image(330, 455, "Faders");
    const durationItem = ["1w", "1m", "3m", "6m", "1y", ""];
    const yStart1 = 455;

    const highlightedFadersImg = this.add
      .image(330, 455, "highlightedFaders")
      .setVisible(false);

    const durationBg = this.add
      .image(200, 500, "addDuration")
      .setVisible(false);
    const durationText = this.add
      .text(120, 500, "", {
        fontSize: "23px",
        fontFamily: "Space Grotesk",
        align: "center",
        color: "rgba(255, 255, 255, 0.5)",
      })
      .setOrigin(0.5, 0.5)
      .setVisible(false);
    const xCord = [80, 130, 185, 240, 285, 330]
    const textObjects1 = durationItem.map((value, index) => {
      let textObject;

      if (value !== "") {
        textObject = this.add
          .text(xCord[index], yStart1, value, {
            fontSize: "24px",
            fontFamily: "Space Grotesk",
            align: "center",
            color: "rgba(255, 255, 255, 0.5)",
          })
          .setOrigin(0.5, 0.5)
          .setInteractive();
      } else {
        textObject = this.add
          .rectangle(xCord[5], yStart1, 40, 30, 0x000000, 0)
          .setOrigin(0.5, 0.5)
          .setInteractive();
      }

      textObject.on("pointerdown", () => {
        textObjects1.forEach((obj) => {
          if (obj.setColor) obj.setColor("rgba(255, 255, 255, 0.5)");
          if (obj.setShadow) obj.setShadow(0, 0, null, 0);
        });

        if (textObject.setColor) textObject.setColor("#ffffff");
        if (textObject.setShadow) textObject.setShadow(2, 2, "#23CD75", 10);

        durationBg.setVisible(false);
        durationText.setVisible(false);
        durationText.setText("");
        highlightedFadersImg.setVisible(false);

        if (index === 5) {
          fadersImage.setVisible(false);
          highlightedFadersImg.setVisible(true);
          durationBg.setVisible(true);
          durationText.setVisible(true);
          durationText.setText("5 weeks");
        } else {
          durationBg.setVisible(true);
          durationText.setVisible(true);
          fadersImage.setVisible(true);

          const durationTexts = [
            "1 week",
            "4 weeks",
            "12 weeks",
            "24 weeks",
            "48 weeks",
          ];
          durationText.setText(durationTexts[index] || "");
        }
      });

      return textObject;
    });

    const continueButton = this.add.image(
      200,
      560,
      isTLY ? "disableButtonBg" : "stakeButtonBg"
    );
    this.add
      .text(200, 560, "Continue", {
        fontSize: "18px",
        fontFamily: "Space Grotesk",
        align: "center",
      })
      .setOrigin(0.5, 0.5);
    continueButton.setInteractive();
    continueButton.on("pointerdown", () => {
      this.scene.stop("StakeCard");
      this.scene.stop("Staking");
      this.scene.launch("OverviewScene");
    });
  },
};

export default Staking;
