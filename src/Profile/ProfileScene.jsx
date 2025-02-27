const ProfileScene = {
  key: "ProfileScene",
  preload: function () {
    const assets = [
      "bg",
      "card",
      "match-bg",
      "logo-background",
      "logo",
      "progressbar",
      "confirmbutton",
      "player1",
      "player2",
      "home-background",
      "battlebg",
      "battlebanner",
      "question",
      "arrowleft",
      "hourlass",
      "unreveal",
      "mystery",
      "coinhead",
      "cointail",
      "red",
      "blue",
      "coinhead",
      "cointail",
      "roundtrap",
      "roundmystery",
      "databg",
      "leaderBoardIcon",
      "moreIcon",
      "totalPlayedGameCard",
      "totalUserCard",
      "totalUserCard (2)",
      "gameController",
      "userIcon",
      "dashCard",
      "highlighted2",
      "dashboardIcon",
      "highlighted5",
      "NavbarCard",
      "profileNavbar",
      "editProfile",
      "editIcon",
      "copyIcon",
      "WalletCard",
      "ReferralCard",
    ];
    assets.forEach((asset) => this.load.image(asset, `${asset}.png`));
  },
  create: function () {
    this.scene.launch("ProfileSceneBg");

    const NavbarCard = this.add.image(200, 70, "NavbarCard");
    NavbarCard.setInteractive();
    NavbarCard.on("pointerdown", () => {
      this.scene.launch("Navbar");
    });

    this.add.image(200, 40, "editProfile");
    this.add
      .text(200, 80, `Username: ${this.registry.get("userName")}`, {
        fontSize: "15px",
        fontFamily: "Space Grotesk",
        color: "#ffffff",
        align: "center",
      })
      .setOrigin(0.5, 0.5);
    const EditButton = this.add.image(270, 80, "editIcon");
    EditButton.setInteractive();
    EditButton.on("pointerdown", () => {
      this.scene.launch("ChangeNameCard");
    });
    this.add
      .text(200, 100, `User ID: ${this.registry.get("userID")}`, {
        fontSize: "15px",
        fontFamily: "Space Grotesk",
        color: "#ffffff",
        align: "center",
      })
      .setOrigin(0.5, 0.5);
    this.add.image(275, 100, "copyIcon");

    this.scene.launch("WalletCard");
    this.scene.launch("TxCard");


    const minScrollY = 0;
    const maxScrollY = 200;

    this.input.on("wheel", (pointer, gameObjects, deltaX, deltaY, deltaZ) => {
      const walletScene = this.scene.get("WalletCard");
      const referralScene = this.scene.get("TxCard");
      
      if(!walletScene || !referralScene) return;

      const walletCamera = walletScene.cameras.main;
      const referralCamera = referralScene.cameras.main;

      if(!walletCamera || !referralCamera) return;

      let moveDistance = deltaY > 0 ? 50 : -50;
      let newWalletY = Phaser.Math.Clamp(
        walletCamera.scrollY + moveDistance,
        minScrollY,
        maxScrollY
      );
      this.tweens.add({
        targets: walletCamera,
        props: { scrollY: newWalletY },
        duration: 200,
        ease: "Power2",
      });

      let newReferralY = Phaser.Math.Clamp(
        referralCamera.scrollY + moveDistance,
        minScrollY,
        maxScrollY
      );
      this.tweens.add({
        targets: referralCamera,
        props: { scrollY: newReferralY },
        duration: 200,
        ease: "Power2",
      });
    });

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
        .image(x, y, i == 4 ? `highlighted${i + 1}` : `menu${i + 1}`)
        .setDisplaySize(iconWidth, iconWidth);
      icon.setInteractive();
      icon.on("pointerdown", () => {
        if (i == 0) {
          this.scene.stop("ProfileScene");
          this.scene.stop("ProfileSceneBg");
          this.scene.stop("WalletCard");
          this.scene.stop("Navbar");
          this.scene.stop("TxCard");
          this.scene.stop("ChangeNameCard");
          this.scene.stop("DepositSuccessCard");
          this.scene.stop("DepositFailedCard");
          this.scene.stop("ProfileDepositQRCard");
          this.scene.stop("WithdrawSuccessCard");
          this.scene.stop("WithdrawFailedCard");
          this.scene.stop("ProfileDepositCard");
          this.scene.start("Home");
        } else if (i == 1) {
          this.scene.stop("ProfileScene");
          this.scene.stop("ProfileSceneBg");
          this.scene.stop("WalletCard");
          this.scene.stop("Navbar");
          this.scene.stop("TxCard");
          this.scene.stop("ChangeNameCard");
          this.scene.stop("DepositSuccessCard");
          this.scene.stop("DepositFailedCard");
          this.scene.stop("ProfileDepositQRCard");
          this.scene.stop("WithdrawSuccessCard");
          this.scene.stop("WithdrawFailedCard");
          this.scene.stop("ProfileDepositCard");
          this.scene.start("DataScene");
        } else if (i == 2) {
          this.scene.stop("ProfileScene");
          this.scene.stop("ProfileSceneBg");
          this.scene.stop("WalletCard");
          this.scene.stop("Navbar");
          this.scene.stop("TxCard");
          this.scene.stop("ChangeNameCard");
          this.scene.stop("DepositSuccessCard");
          this.scene.stop("DepositFailedCard");
          this.scene.stop("ProfileDepositQRCard");
          this.scene.stop("WithdrawSuccessCard");
          this.scene.stop("WithdrawFailedCard");
          this.scene.stop("ProfileDepositCard");
          this.scene.start("StakeScene");
        } else if (i == 3) {
          this.scene.stop("ProfileScene");
          this.scene.stop("ProfileSceneBg");
          this.scene.stop("WalletCard");
          this.scene.stop("Navbar");
          this.scene.stop("TxCard");
          this.scene.stop("ChangeNameCard");
          this.scene.stop("DepositSuccessCard");
          this.scene.stop("DepositFailedCard");
          this.scene.stop("ProfileDepositQRCard");
          this.scene.stop("WithdrawSuccessCard");
          this.scene.stop("WithdrawFailedCard");
          this.scene.stop("ProfileDepositCard");
          this.scene.start("FriendScene");
        } else if (i == 4) return;
      });
      menuContainer.add(icon);
    }
  },
};

export default ProfileScene;
