
import socket from "../../socket";

const DepositScene = {
  key: "DepositScene",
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
      "highlighted4"
    ];
    assets.forEach((asset) => this.load.image(asset, `${asset}.png`));
  },
  create: function () {
    socket.removeAllListeners();

    const Bg = this.add.image(200, 400, "bg");
    Bg.setDisplaySize(this.cameras.main.width, this.cameras.main.height);

    // Logo Card
    this.add.image(200, 70, "logo-background");
    const logo = this.add.image(200, 40, "logo");
    logo.setScale(0.3);
    this.add
      .text(200, 90, "Keep The Stakes Wild", {
        fontSize: "16px",
        fontFamily: "Space Grotesk",
        color: "#ffd04a",
        align: "center",
      })
      .setOrigin(0.5, 0.5);

    this.scene.launch("DepositCard");
    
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
        .image(x, y, i == 0 ? `highlighted${i + 1}` : `menu${i + 1}`)
        .setDisplaySize(iconWidth, iconWidth);
      icon.setInteractive();
      icon.on("pointerdown", () => {
        if (i == 0) {
          return;
        } else if (i == 1) {
          this.scene.stop("PlaceWager");
          this.scene.stop("AcceptWager");
          this.scene.stop("WaitingRoomCard");
          this.scene.stop("DepositCard");
          this.scene.stop("DepositedCard");
          this.scene.stop("DepositQR");
          this.scene.stop("DepositScene");
          this.scene.stop("BattleFooter");
          this.scene.stop("Matching");
          this.scene.stop("MatchingFound");
          this.scene.start("DataScene");

        } else if (i == 2) {
          this.scene.stop("PlaceWager");
          this.scene.stop("AcceptWager");
          this.scene.stop("WaitingRoomCard");
          this.scene.stop("DepositCard");
          this.scene.stop("DepositedCard");
          this.scene.stop("DepositQR");
          this.scene.stop("DepositScene");
          this.scene.stop("Matching");
          this.scene.stop("MatchingFound");
          this.scene.start("StakeScene");
        } else if (i == 3) {
          this.scene.stop("PlaceWager");
          this.scene.stop("AcceptWager");
          this.scene.stop("WaitingRoomCard");
          this.scene.stop("DepositCard");
          this.scene.stop("DepositedCard");
          this.scene.stop("DepositQR");
          this.scene.stop("DepositScene");
          this.scene.stop("Matching");
          this.scene.stop("MatchingFound");
          this.scene.start("FriendScene");
        } else if (i == 4) {
          this.scene.stop("PlaceWager");
          this.scene.stop("AcceptWager");
          this.scene.stop("WaitingRoomCard");
          this.scene.stop("DepositCard");
          this.scene.stop("DepositedCard");
          this.scene.stop("DepositQR");
          this.scene.stop("DepositScene");
          this.scene.stop("Matching");
          this.scene.stop("MatchingFound");
          this.scene.start("ProfileScene");
        }
      });
      menuContainer.add(icon);
    }




  },
};

export default DepositScene;
