import socket from "../socket";

const BattleFooter = {
  key: "BattleFooter",
  preload: function () {
    const assets = [
      "ActiveTrapBg",
      "DisableTrapBg",
      "ActiveTransportBg",
      "ActiveTimeBg",
      "DisableTimeBg",
      "battlebanner",
      "blueButtonBg",
      "whiteButtonBg",
    ];
    assets.forEach((asset) => this.load.image(asset, `${asset}.png`));
  },
  create: function () {
      const BattleFooter = this.add.image(
        200,
        this.cameras.main.height - 60,
        "battlebanner"
      );
      BattleFooter.setDisplaySize(this.cameras.main.width, 120);


      // const footerTitle = this.add
      // .text(200, 700, "Abilities", {
      //   fontSize: "14px",
      //   fontFamily: "Space Grotesk",
      //   color: "#ffffff",
      //   align: "center",
      // })
      // .setOrigin(0.5, 0.5);


      // const abilityButtonContainer = this.add.container(0, 0)
      // const buttonSpacing = 20;
      // const button1 = this.add
      //   .image(
      //     this.cameras.main.width / 2 - 100 - buttonSpacing,
      //     this.cameras.main.height - 60,
      //     "ActiveTransportBg"
      //   )
      //   .setInteractive()
      // const button1Text = this.add
      //   .text(this.cameras.main.width / 2 - 100 - buttonSpacing, 780, "Random Teleport", {
      //       fontSize: "14px",
      //       fontFamily: "Space Grotesk",
      //       color: "#ffffff",
      //       align: "center",
      //   })
      //   .setOrigin(0.5, 0.5);
      // const button2 = this.add
      //   .image(
      //     this.cameras.main.width / 2,
      //     this.cameras.main.height - 60,
      //     "DisableTrapBg"
      //   )
      //   .setInteractive()
      // const button2Text = this.add
      //   .text(this.cameras.main.width / 2, 780, "Trap Reveal", {
      //       fontSize: "14px",
      //       fontFamily: "Space Grotesk",
      //       color: "#ffffff",
      //       align: "center",
      //   })
      //   .setOrigin(0.5, 0.5);

      // const button3 = this.add
      //   .image(
      //     this.cameras.main.width / 2 + 100 + buttonSpacing,
      //     this.cameras.main.height - 60,
      //     "DisableTimeBg"
      //   )
      //   .setInteractive()
      // const button3Text = this.add
      //   .text(this.cameras.main.width / 2 + 100 + buttonSpacing, 780, "Add Time", {
      //       fontSize: "14px",
      //       fontFamily: "Space Grotesk",
      //       color: "#ffffff",
      //       align: "center",
      //   })
      //   .setOrigin(0.5, 0.5);



      // abilityButtonContainer.add([button1, button1Text, button2, button2Text, button3, button3Text])
      
      // button1.on("pointerdown", () => {
      //   console.log("Teleport Button clicked");
      //   this.registry.set("teleportEnable", true);
      //   teleportContainer.setVisible(true);
      //   abilityButtonContainer.setVisible(false);
      //   footerTitle.setText("Random Teleport: Teleport to a random tile?");
      // });

      // button2.on("pointerdown", () => {
      //   console.log("Button 2 clicked!");
      //   teleportContainer.setVisible(true);
      //   abilityButtonContainer.setVisible(false);
      //   footerTitle.setText("Reveal Trap: Check 1 tile for traps");
      // });

      // button3.on("pointerdown", () => {
      //   console.log("Button 3 clicked!");
      //   this.registry.set("addTimeEnable", true);
      //   teleportContainer.setVisible(true);
      //   abilityButtonContainer.setVisible(false);
      //   footerTitle.setText("Add Time - Add 5 seconds to your timer?");
      // });


      // const teleportContainer = this.add.container(0, 0).setVisible(false)
      // const confirmButton = this.add
      //   .image(
      //     this.cameras.main.width / 2 + 95,
      //     this.cameras.main.height - 50,
      //     "blueButtonBg"
      //   )
      //   .setInteractive()
      // const confirmButtonText = this.add
      //   .text(this.cameras.main.width / 2 + 95, this.cameras.main.height - 50, "Confirm", {
      //       fontSize: "14px",
      //       fontFamily: "Space Grotesk",
      //       color: "#ffffff",
      //       align: "center",
      //   })
      //   .setOrigin(0.5, 0.5);
      // const cancelButton = this.add
      //   .image(
      //     this.cameras.main.width / 2 - 95,
      //     this.cameras.main.height - 50,
      //     "whiteButtonBg"
      //   )
      //   .setInteractive()
      // const cancelButtonText = this.add
      //   .text(this.cameras.main.width / 2 - 95, this.cameras.main.height - 50, "Cancel", {
      //       fontSize: "14px",
      //       fontFamily: "Space Grotesk",
      //       color: "#ffffff",
      //       align: "center",
      //   })
      //   .setOrigin(0.5, 0.5);
      //   teleportContainer.add([confirmButton, confirmButtonText, cancelButton, cancelButtonText])

      //   confirmButton.on('pointerdown', () => {
      //     teleportContainer.setVisible(false);
      //     abilityButtonContainer.setVisible(true);
      //     footerTitle.setText("Abilities");
          
      //   });

      //   cancelButton.on('pointerdown', () => {
      //     teleportContainer.setVisible(false);
      //     abilityButtonContainer.setVisible(true);
      //     footerTitle.setText("Abilities");
      //   })



  },

  update: function () {},
};

export default BattleFooter;
