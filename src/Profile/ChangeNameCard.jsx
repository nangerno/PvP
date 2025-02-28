import InputText from 'phaser3-rex-plugins/plugins/inputtext.js';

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
        "CommonButton"
      ];
      assets.forEach((asset) => this.load.image(asset, `${asset}.png`));
    },
    create: function () {
        this.registry.set("userName", this.registry.get("userName"));
        this.add.image(200, 400, "changeNameCardBg");
        this.add
        .text(200, 310, "Change Username", {
          fontSize: "20px",
          fontFamily: "Space Grotesk",
          align: "center",
        })
        .setOrigin(0.5, 0.5);
        this.add
        .text(200, 340, `Current Username: ${this.registry.get("userName")}`, {
          fontSize: "15px",
          fontFamily: "Space Grotesk",
          align: "center",
        }).setOrigin(0.5, 0.5);
        var config = {
          type: 'text',
          placeholder: 'Enter New Username',
          fontSize: '18px',
          fontFamily: "Space Grotesk",
          color: '#fff',
          backgroundColor: 'rgba(18, 187, 203, 0.5)'
        };
        let newName = null;
        var inputText = new InputText(this, 200, 390, 300, 50, config);
        this.add.existing(inputText);
        inputText.on('textchange', function(inputText){
          newName = inputText.text;
        });

        const saveBtn = this.add.image(200, 450, "CommonButton");
        this.add
        .text(200, 450, "CONFIRM", {
          fontSize: "18px",
          fontFamily: "Space Grotesk",
          align: "center",
        })
        .setOrigin(0.5, 0.5);
        saveBtn.setInteractive();
        saveBtn.on("pointerdown", () => {
          this.registry.set("userName", newName);
          this.scene.stop("ChangeNameCard");
        })
    },
  };
  
  export default ChangeNameCard;
  