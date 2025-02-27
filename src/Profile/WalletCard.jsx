const WalletCard = {
    key: "WalletCard",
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
        "WalletCard",
        "Wallet",
        "WalletInfoBg",
        "whiteButtonBg",
        "blueButtonBg",
        "solIcon",
        
      ];
      assets.forEach((asset) => this.load.image(asset, `${asset}.png`));
    },
    create: function () {
      this.add.image(200, 300, "WalletCard");
      this.add.image(130, 160, "Wallet");
      this.add
      .text(210, 160, "Your wallet", {
        fontSize: "24px",
        fontFamily: "Space Grotesk",
        color: "#ffffff",
        align: "center",
      })
      .setOrigin(0.5, 0.5);
      this.add
      .text(210, 210, "Wallet Address (SOL)", {
        fontSize: "16px",
        fontFamily: "Space Grotesk",
        color: "#ffffff",
        align: "center",
      })
      .setOrigin(0.5, 0.5);
      this.add.image(150, 240, "solIcon");
      const simplifyAddress = (address, startLength = 4, endLength = 4) => {
        if (address.length <= startLength + endLength) {
          return address;
        }
        
        const start = address.slice(0, startLength);
        const end = address.slice(-endLength);
        
        return `${start}...${end}`;
      }
      this.add
      .text(210, 240, simplifyAddress(this.registry.get("walletAddress")), {
        fontSize: "16px",
        fontFamily: "Space Grotesk",
        color: "#ffffff",
        align: "center",
      })
      .setOrigin(0.5, 0.5);
      const graphics = this.add.graphics();
      graphics.lineStyle(1, 0x12BBCB, 0.2);
      graphics.strokeLineShape(new Phaser.Geom.Line(100, 260, 300, 260));
      this.add
      .text(200, 275, "Balances", {
        fontSize: "16px",
        fontFamily: "Space Grotesk",
        color: "#ffffff",
        align: "center",
      })
      .setOrigin(0.5, 0.5);
      this.add
      .text(150, 310, "TLY", {
        fontSize: "16px",
        fontFamily: "Space Grotesk",
        color: "#ffffff",
        align: "center",
      })
      .setOrigin(0.5, 0.5);
      this.add
      .text(150, 340, "99,999", {
        fontSize: "16px",
        fontFamily: "Space Grotesk",
        color: "#ffffff",
        align: "center",
      })
      .setOrigin(0.5, 0.5);
      this.add
      .text(250, 310, "TLY LP", {
        fontSize: "16px",
        fontFamily: "Space Grotesk",
        color: "#ffffff",
        align: "center",
      })
      .setOrigin(0.5, 0.5);
      this.add
      .text(250, 340, "99,999", {
        fontSize: "16px",
        fontFamily: "Space Grotesk",
        color: "#ffffff",
        align: "center",
      })
      .setOrigin(0.5, 0.5);


      this.add.image(200, 280, "WalletInfoBg");
      this.add.image(120, 410, "whiteButtonBg");
      this.add
      .text(120, 410, "Deposit", {
        fontSize: "18px",
        fontFamily: "Space Grotesk",
        color: "#ffffff",
        align: "center",
      })
      .setOrigin(0.5, 0.5);
      const withdrawButton = this.add.image(280, 410, "blueButtonBg");
      this.add
      .text(280, 410, "Withdraw", {
        fontSize: "18px",
        fontFamily: "Space Grotesk",
        color: "#ffffff",
        align: "center",
      })
      .setOrigin(0.5, 0.5);
      withdrawButton.setInteractive();
      withdrawButton.on("pointerdown", () => {
        // this.scene.stop("WalletCard");
        // this.scene.launch("ProfileDepositCard");
      })

    },
  };
  
  export default WalletCard;
  