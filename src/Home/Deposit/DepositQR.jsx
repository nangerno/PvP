const DepositQR = {
    key: "DepositQR",
    preload: function () {
      const assets = [
        "arrowleft",
        "depositQR",
        "depositQRBg",
        "blueButtonBg",
        "whiteButtonBg",
        "solIcon"
      ];
      assets.forEach((asset) => this.load.image(asset, `${asset}.png`));
    },
    create: function () {
      this.add.image(200, 400, "depositQRBg");
      this.add.image(200, 350, "depositQR");
      this.add.image(150, 475, "solIcon");
      const simplifyAddress = (address, startLength = 4, endLength = 4) => {
        if (address.length <= startLength + endLength) {
          return address;
        }
        
        const start = address.slice(0, startLength);
        const end = address.slice(-endLength);
        
        return `${start}...${end}`;
      }
      this.add
      .text(210, 475, simplifyAddress(this.registry.get("walletAddress")), {
        fontSize: "16px",
        fontFamily: "Space Grotesk",
        color: "#ffffff",
        align: "center",
      })
      .setOrigin(0.5, 0.5);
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
      copyAddressButton.on("pointerdown", async () => {
        await navigator.clipboard.writeText(this.registry.get("walletAddress"));
      });
    },
  };
  
  export default DepositQR;
  