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
      "abilityButton1",
      "abilityButton2",
      "abilityButton3",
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
    const Bg = this.add.image(200, 400, "databg");
    Bg.setDisplaySize(this.cameras.main.width, this.cameras.main.height);

    const NavbarCard = this.add.image(200, 70, "NavbarCard");
    NavbarCard.setInteractive();
    NavbarCard.on("pointerdown", () => {
      this.scene.launch("Navbar");
      // NavbarCard.setTexture("profileNavbar");
    });

    this.add.image(200, 40, "editProfile");
    this.add
      .text(200, 80, "Username: Keefe", {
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
    })
    this.add
      .text(200, 100, "User ID: 123456789", {
        fontSize: "15px",
        fontFamily: "Space Grotesk",
        color: "#ffffff",
        align: "center",
      })
      .setOrigin(0.5, 0.5);
    this.add.image(275, 100, "copyIcon");
    this.scene.launch("WalletCard");
    // this.scene.launch("TxCard");
    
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
        console.log(`menu ${i + 1} clicked!`);
        if (i == 0) {
          this.scene.stop("ProfileScene");
          this.scene.stop("WalletCard");
          this.scene.stop("Navbar");
          this.scene.start("Home");
        } else if (i == 1) {
          this.scene.stop("ProfileScene");
          this.scene.stop("WalletCard");
          this.scene.stop("Navbar");
          this.scene.start("DataScene");
        } else if (i == 2) {
          this.scene.stop("ProfileScene");
          this.scene.stop("WalletCard");
          this.scene.stop("Navbar");
          this.scene.start("StakeScene");
        } else if (i == 3) {
          this.scene.stop("ProfileScene");
          this.scene.stop("WalletCard");
          this.scene.stop("Navbar");
          this.scene.start("FriendScene");
        } else if (i == 4) return;
      });
      menuContainer.add(icon);
    }
  },
};

export default ProfileScene;
