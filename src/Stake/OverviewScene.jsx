const OverviewScene = {
    key: "OverviewScene",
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
      ];
      assets.forEach((asset) => this.load.image(asset, `${asset}.png`));
    },
    create: function () {
        this.add.image(200, 400, "activeCardBg");
       this.add.image(200, 420, "overviewBg");
      
      this.add
        .text(200, 200, "Lock Overview", {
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
      const questionButton = this.add.image(350, 200, "question");
      this.add
      .text(110, 240, "TLY to be locked", {
        fontSize: "15px",
        fontFamily: "Space Grotesk",
        color: "rgba(255, 255, 255, 0.5)",
        align: "center",
      })
      .setOrigin(0.5, 0.5);
      this.add
        .text(120, 270, "999,999 TLY", {
          fontSize: "24px",
          fontFamily: "Space Grotesk",
          color: "#ffffff",
          align: "center",
        })
        .setOrigin(0.5, 0.5);
        this.add
        .text(85, 300, "Total APR", {
          fontSize: "15px",
          fontFamily: "Space Grotesk",
          color: "rgba(255, 255, 255, 0.5)",
          align: "center",
        })
        .setOrigin(0.5, 0.5);
        this.add
          .text(100, 330, "Up to 3.5%", {
            fontSize: "20px",
            fontFamily: "Space Grotesk",
            color: "#ffffff",
            align: "center",
          })
          .setOrigin(0.5, 0.5);
          this.add
          .text(80, 360, "Duration", {
            fontSize: "15px",
            fontFamily: "Space Grotesk",
            color: "rgba(255, 255, 255, 0.5)",
            align: "center",
          })
          .setOrigin(0.5, 0.5);
          this.add
            .text(95, 390, "5 weeeks", {
              fontSize: "20px",
              fontFamily: "Space Grotesk",
              color: "#ffffff",
              align: "center",
            })
            .setOrigin(0.5, 0.5);

            this.add.image(200, 500, "unlockDateBg");
            this.add
            .text(90, 480, "Unlock on", {
              fontSize: "15px",
              fontFamily: "Space Grotesk",
              color: "rgba(255, 255, 255, 0.5)",
              align: "center",
            }).setOrigin(0.5, 0.5)
            this.add
            .text(180, 500, "10 Jul 2025 08:00 UTC ", {
              fontSize: "24px",
              fontFamily: "Space Grotesk",
              color: "#ffffff",
              align: "center",
            }).setOrigin(0.5, 0.5);
        const stakeButton = this.add.image(200, 580, "stakeButtonBg");
        this.add
          .text(200, 580, "Stake", {
            fontSize: "18px",
            fontFamily: "Space Grotesk",
            align: "center",
          })
          .setOrigin(0.5, 0.5);
        stakeButton.setInteractive();
        stakeButton.on("pointerdown", () => {
          this.scene.stop("StakeCard");
          this.scene.stop("Staking");
          this.scene.stop("OverviewScene");
          this.scene.launch("Success");
        //   this.scene.launch("Failed");
        })
    },
  };
  
  export default OverviewScene;
  