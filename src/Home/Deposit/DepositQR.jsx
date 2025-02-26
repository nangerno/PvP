const DepositQR = {
    key: "DepositQR",
    preload: function () {
      const assets = [
        "arrowleft",
        "depositQR",
        "blueButtonBg",
        "whiteButtonBg",
      ];
      assets.forEach((asset) => this.load.image(asset, `${asset}.png`));
    },
    create: function () {
      this.add.image(200, 400, "depositQR");
      const BeforeButton = this.add.image(50, 230, "arrowleft");
      BeforeButton.setInteractive();
      BeforeButton.on("pointerdown", ()=> {
        this.scene.stop("DepositQR");
        this.scene.launch("DepositedCard");
      })
      
      const downloadQRButton = this.add.image(120, 540, "blueButtonBg");
      this.add.text(120, 540, "Download QR", {
        fontSize: "18px",
        fontFamily: "Space Grotesk",
        color: "#ffffff",
        align: "center",
      }).setOrigin(0.5, 0.5);
      downloadQRButton.setInteractive();
      downloadQRButton.on("pointerdown", async () => {
        const response = await fetch("depositQR.png", {
          mode: 'cors',
        });
        const blob = await response.blob();
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = "image.png";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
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

      });
    },
  };
  
  export default DepositQR;
  