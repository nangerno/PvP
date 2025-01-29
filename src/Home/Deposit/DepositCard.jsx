const DepositCard = {
    key: "DepositCard",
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
      this.add.text(160, 180, "User ID: 123456789", {
        fontSize: "13px",
        fontFamily: "Space Grotesk",
        color: "#ffffff",
        align: "center",
      });
      this.add.image(285, 185, "copyIcon");
  
      // Deposit Card
  
      this.add.image(200, 400, "depositCardBg");
      this.add.image(70, 300, "depositCardLogo");
      this.add.text(110, 280, "Keefe", {
        fontSize: "18px",
        fontFamily: "Space Grotesk",
        color: "#ffffff",
        align: "center",
      });
      this.add.text(110, 300, "0 TLY", {
        fontSize: "22px",
        fontFamily: "Space Grotesk",
        color: "#ffffff",
        align: "center",
      });
      this.add.image(300, 300, "ArrowClockwise");
      this.add.image(340, 300, "player1");
      this.add.image(200, 420, "depositTabs");
      
      let TLY = true;
      const updateTextAndButtons = () => {
        messageText.setText(
          TLY
            ? "You need to have at least 10,000 TLY to start playing."
            : "TLY LP Tokens are only for staking. After depositing \nTLP LP tokens, proceed to the Stake tab."
        );
  
        TLYButton.setColor(TLY ? "#ffffff" : "rgba(255,255,255,0.5)");
        TLYLPButton.setColor(!TLY ? "#ffffff" : "rgba(255,255,255,0.5)");
      }
  
      const messageText = this.add.text(50, 350, "", {
        fontSize: "12px",
        fontFamily: "Space Grotesk",
        color: "#DA5E5E",
        align: "center",
      });
  
      const TLYButton = this.add.text(160, 410, "TLY", {
        fontSize: "18px",
        fontFamily: "Space Grotesk",
        align: "center",
      });
      TLYButton.setInteractive();
  
      const TLYLPButton = this.add.text(200, 410, "TLY LP", {
        fontSize: "18px",
        fontFamily: "Space Grotesk",
        align: "center",
      });
      TLYLPButton.setInteractive();
      TLYButton.on("pointerdown", () => {
        TLY = !TLY;
        updateTextAndButtons();
      });
  
      TLYLPButton.on("pointerdown", () => {
        TLY = !TLY;
        updateTextAndButtons();
      });
  
      updateTextAndButtons();

      const depositButton = this.add.image(200, 490, "depositButton");
      depositButton.setInteractive();
      depositButton.on("pointerdown", () => {
        this.scene.stop("DepositCard");
        this.scene.start("DepositQR");
      });
      
    },
  };
  
  export default DepositCard;
  