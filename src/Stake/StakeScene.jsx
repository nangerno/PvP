const StakeScene = {
    key: "StakeScene",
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
        const Bg = this.add.image(200, 400, "databg");
        Bg.setDisplaySize(this.cameras.main.width, this.cameras.main.height);
        this.add
        .text(110, 40, "Gridlock Data", {
          fontSize: "30px",
          fontFamily: "Arial",
          color: "#ffffff",
          align: "center",
        })
        .setOrigin(0.5, 0.5);
        const moreButton = this.add.image(380, 40, "moreIcon");
        moreButton.setInteractive();
        moreButton.on('pointerdown', () => {

        })
    //   this.add.image(200, 400, "StakeBg");
    //   this.add.text(130, 200, "Staked Tokens", {
    //     fontSize: "24px",
    //     fontFamily: "Arial",
    //     color: "#ffffff",
    //     align: "center",
    //   }).setOrigin(0.5, 0.5)
    //   const filterButton = this.add.image(350, 200, "filterIcon");
    //   this.add.text(200, 250, "No staked tokens", {
    //     fontSize: "20px",
    //     fontFamily: "Arial",
    //     color: "#ffffff",
    //     align: "center",
    //   }).setOrigin(0.5, 0.5)
    //   const stakeButton = this.add.image(200, 300, "blueButtonBg");
    //   this.add.text(200, 300, "Stake now", {
    //     fontSize: "20px",
    //     fontFamily: "Arial",
    //     color: "#ffffff",
    //     align: "center",
    //   }).setOrigin(0.5, 0.5)

      this.scene.launch("StakeCard");
    // Main menu
    const menuBackground = this.add.image(200, 770, "menu");
    menuBackground.setDisplaySize(this.cameras.main.width + 50, 150);
    const menuContainer = this.add.container(200, 770);
    const iconWidth = 64;
    const totalIcons = 5;
    const spacing =
      (this.cameras.main.width - totalIcons * iconWidth) / (totalIcons + 1);

    for (let i = 0; i < totalIcons; i++) {
      const x =
        -this.cameras.main.width / 2 +
        spacing +
        i * (iconWidth + spacing) +
        iconWidth / 2;
      const y = -10;
      const icon = this.add
        .image(x, y, i == 2 ? `highlighted${i + 1}` : `menu${i + 1}`)
        .setDisplaySize(iconWidth, iconWidth);
      icon.setInteractive();
      icon.on("pointerdown", () => {
        console.log(`menu ${i + 1} clicked!`);
        if (i == 0) {
          this.scene.stop("StakeCard");
          this.scene.start("Deposit");
        }
        else if (i == 1) {
          this.scene.stop("StakeCard");
          this.scene.start("Dash");
        
        }
        else if (i == 2) {
          
        }
      });
      menuContainer.add(icon);
    }
    },
  };
  
  export default StakeScene;
  