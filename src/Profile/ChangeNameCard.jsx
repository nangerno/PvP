const ChangeNameCard = {
    key: "ChangeNameCard",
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
        "successBg",
        "failedBg",
        "depositSuccessCardBg",
        "depositFailedCardBg",
        "changeNameCardBg",
        "depositButton",
      ];
      assets.forEach((asset) => this.load.image(asset, `${asset}.png`));
    },
    create: function () {
        this.add.image(200, 400, "changeNameCardBg");
        this.add
        .text(200, 310, "Change Username", {
          fontSize: "20px",
          fontFamily: "Space Grotesk",
          align: "center",
        })
        .setOrigin(0.5, 0.5);
        this.add
        .text(200, 330, "Current Username: Keefe", {
          fontSize: "18px",
          fontFamily: "Space Grotesk",
          align: "center",
        })
        .setOrigin(0.5, 0.5);
        this.add.image(200, 450, "depositButton");
    },
  };
  
  export default ChangeNameCard;
  