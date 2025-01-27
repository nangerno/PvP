const Success = {
    key: "Success",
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
        "unlockDateBg",
        "stakeButtonBg",
        "overviewBg",
        "activeCardBg",
        "successBg",
        "failedBg",
      ];
      assets.forEach((asset) => this.load.image(asset, `${asset}.png`));
    },
    create: function () {
        this.add.image(200, 400, "successBg");
      
      
        const returnButton = this.add.image(120, 540, "whiteButtonBg");
        this.add
          .text(120, 540, "Return", {
            fontSize: "18px",
            fontFamily: "Arial",
            align: "center",
          })
          .setOrigin(0.5, 0.5);
          returnButton.setInteractive();
          returnButton.on("pointerdown", () => {
          this.scene.stop("StakeCard");
          this.scene.stop("Staking");
          this.scene.launch("OverviewScene");
        })
        const stakeMoreButton = this.add.image(280, 540, "blueButtonBg");
        this.add
          .text(280, 540, "Stake more", {
            fontSize: "18px",
            fontFamily: "Arial",
            align: "center",
          })
          .setOrigin(0.5, 0.5);
          stakeMoreButton.setInteractive();
          stakeMoreButton.on("pointerdown", () => {
          this.scene.stop("StakeCard");
          this.scene.stop("Staking");
          this.scene.launch("OverviewScene");
        })
    },
  };
  
  export default Success;
  