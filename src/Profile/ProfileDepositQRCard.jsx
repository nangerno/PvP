const ProfileDepositQRCard = {
    key: "ProfileDepositQRCard",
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
        "arrowleft",
        "blueButtonBg",
        "whiteButtonBg",
        "closeIcon",
      ];
      assets.forEach((asset) => this.load.image(asset, `${asset}.png`));
    },
    create: function () {
      this.add.image(200, 400, "depositQR");
      const BeforeButton = this.add.image(50, 230, "arrowleft");
      BeforeButton.setInteractive();
      BeforeButton.on("pointerdown", ()=> {
        this.scene.stop("ProfileDepositQRCard");
        this.scene.launch("ProfileScene");
      })
      const closeButton = this.add.image(350, 230, "closeIcon");
      closeButton.setInteractive();
      closeButton.on("pointerdown", ()=> {
        this.scene.stop("ProfileDepositQRCard");
        this.scene.launch("ProfileScene");
      })
      const downloadQRButton = this.add.image(120, 540, "blueButtonBg");
      this.add.text(120, 540, "Download QR", {
        fontSize: "18px",
        fontFamily: "Space Grotesk",
        color: "#ffffff",
        align: "center",
      }).setOrigin(0.5, 0.5);
      downloadQRButton.setInteractive();
      downloadQRButton.on("pointerdown", () => {
        this.scene.stop("ProfileDepositQRCard");
        this.scene.launch("ProfileScene");
      });
      const copyAddressButton = this.add.image(280, 540, "whiteButtonBg");
      this.add.text(280, 540, "Copy address", {
        fontSize: "18px",
        fontFamily: "Space Grotesk",
        color: "#12BBCB",
        align: "center",
      }).setOrigin(0.5, 0.5);
      copyAddressButton.setInteractive();
      copyAddressButton.on("pointerdown", () => {
        this.scene.stop("ProfileDepositQRCard");
        this.scene.launch("ProfileScene");
        
      });
    },
  };
  
  export default ProfileDepositQRCard;
  