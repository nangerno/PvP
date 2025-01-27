const StakeCard = {
    key: "StakeCard",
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
      ];
      assets.forEach((asset) => this.load.image(asset, `${asset}.png`));
    },
    create: function () {
      this.add.image(200, 400, "StakeBg");
      this.add.text(120, 200, "Staked Tokens", {
        fontSize: "24px",
        fontFamily: "Arial",
        color: "#ffffff",
        align: "center",
      }).setOrigin(0.5, 0.5)
      const filterButton = this.add.image(350, 200, "filterIcon");
      this.add.text(200, 250, "No staked tokens", {
        fontSize: "20px",
        fontFamily: "Arial",
        color: "#ffffff",
        align: "center",
      }).setOrigin(0.5, 0.5)
      const stakeButton = this.add.image(200, 300, "blueButtonBg");
      this.add.text(200, 300, "Stake now", {
        fontSize: "20px",
        fontFamily: "Arial",
        color: "#ffffff",
        align: "center",
      }).setOrigin(0.5, 0.5)
      stakeButton.setInteractive();
      stakeButton.on("pointerdown", () => {
        this.scene.stop("StakeCard");
        this.scene.launch("Staking");
      })
    },
  };
  
  export default StakeCard;
  