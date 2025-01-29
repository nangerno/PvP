const Navbar = {
  key: "Navbar",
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
      "CaretUp",
      "ArrowsInSimple",
      "profileNavbar",
      "CaretUp",
      "editProfile",
      "copyIcon",
      "editIcon",
      "disableUploadButton",
      "uploadButton",
      "profile1",
      "profile2",
      "profile3",
      "profile4",
    ];
    assets.forEach((asset) => this.load.image(asset, `${asset}.png`));
  },
  create: function () {
    this.add.image(200, 320, "profileNavbar");
    let clicked = false;
    const extendButton = this.add.image(360, 40, "ArrowsInSimple");
    extendButton.setInteractive();
    extendButton.on("pointerdown", () => {
      clicked = !clicked;
      if (clicked) {
      } else {
      }
    });

    let clicked1 = false;
    const holdButton = this.add.image(200, 650, "CaretUp");
    holdButton.setInteractive();
    holdButton.on("pointerdown", () => {
      clicked1 = !clicked1;
      if (clicked1) {
        this.scene.stop("Navbar");
      } else {
        return;
      }
    });
    this.add.image(200, 50, "editProfile");
    this.add
      .text(200, 90, "Username: Keefe", {
        fontSize: "15px",
        fontFamily: "Space Grotesk",
        color: "#ffffff",
        align: "center",
      })
      .setOrigin(0.5, 0.5);
    this.add.image(270, 90, "editIcon");
    this.add
      .text(200, 110, "User ID: 123456789", {
        fontSize: "15px",
        fontFamily: "Space Grotesk",
        color: "#ffffff",
        align: "center",
      })
      .setOrigin(0.5, 0.5);
    this.add.image(275, 110, "copyIcon");
    this.add.image(200, 150, "disableUploadButton");
    this.add
      .text(200, 150, "Invite a Friend to\n upload a custom avatar", {
        fontSize: "15px",
        fontFamily: "Space Grotesk",
        color: "#ffffff",
        align: "center",
      })
      .setOrigin(0.5, 0.5);
    //   this.add.image(200, 150, "uploadButton");
    this.add
      .text(200, 200, "Or choose from the avatars below:", {
        fontSize: "18px",
        fontFamily: "Space Grotesk",
        color: "#ffffff",
        align: "center",
      })
      .setOrigin(0.5, 0.5);
    const rows = 2;
    const cols = 2;
    const imageKeys = ["profile1", "profile2", "profile3", "profile4"];
    const startX = 110;
    const startY = 350;
    const offsetX = 170;
    const offsetY = 170;

    let index = 0;

    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        if (index >= imageKeys.length) break;
        const x = startX + col * offsetX;
        const y = startY + row * offsetY;
        this.add.image(x, y, imageKeys[index]);
        index++;
      }
    }
  },
};

export default Navbar;
