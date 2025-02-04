const TxCard = {
    key: "TxCard",
    preload: function () {
      const assets = [

        "TxCard",
      ];
      assets.forEach((asset) => this.load.image(asset, `${asset}.png`));
    },
    create: function () {
      this.add.image(200, 670, "TxCard");
      // const referralScene = this.scene.get("TxCard");
    
      // const referralCamera = referralScene.cameras.main;      
      // const minY = 0;
      // const maxY = 300;
      
      // this.input.mouse.wheelCallback = (event) => {
      //   let moveDistance = 0;
      //   if (event.deltaY < 0) {
      //     moveDistance = -50;
      //   } else if (event.deltaY > 0) {
      //     moveDistance = 50;
      //   }
      //   let newY = Phaser.Math.Clamp(referralCamera.y + moveDistance, minY, maxY);
    
      //   this.tweens.add({
      //     targets: referralCamera,
      //     y: newY,
      //     duration: 200,
      //     ease: "Power2",
      //   });
      // };
      
      // window.addEventListener("wheel", (event) => {
      //   this.input.mouse.wheelCallback(event);
      // });
    //   this.add
    //   .text(210, 160, "Your wallet", {
    //     fontSize: "24px",
    //     fontFamily: "Space Grotesk",
    //     color: "#ffffff",
    //     align: "center",
    //   })
    //   .setOrigin(0.5, 0.5);
    //   this.add.image(200, 280, "WalletInfoBg");
    //   this.add.image(120, 410, "whiteButtonBg");
    //   this.add
    //   .text(120, 410, "Deposit", {
    //     fontSize: "18px",
    //     fontFamily: "Space Grotesk",
    //     color: "#ffffff",
    //     align: "center",
    //   })
    //   .setOrigin(0.5, 0.5);
    //   this.add.image(280, 410, "blueButtonBg");
    //   this.add
    //   .text(280, 410, "Withdraw", {
    //     fontSize: "18px",
    //     fontFamily: "Space Grotesk",
    //     color: "#ffffff",
    //     align: "center",
    //   })
    //   .setOrigin(0.5, 0.5);
    },
  };
  
  export default TxCard;
  