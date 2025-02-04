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


      this.add
      .text(200, 700, "Abilities", {
        fontSize: "14px",
        fontFamily: "Space Grotesk",
        color: "#ffffff",
        align: "center",
      })
      .setOrigin(0.5, 0.5);

      const buttonSpacing = 5;
      const button1 = this.add
        .image(
          this.cameras.main.width / 2 - 100 - buttonSpacing,
          this.cameras.main.height - 60,
          "ActiveTransportBg"
        )
        .setInteractive()
        this.add
        .text(this.cameras.main.width / 2 - 100 - buttonSpacing, 780, "Random Teleport", {
            fontSize: "14px",
            fontFamily: "Space Grotesk",
            color: "#ffffff",
            align: "center",
        })
        .setOrigin(0.5, 0.5);
      const button2 = this.add
        .image(
          this.cameras.main.width / 2,
          this.cameras.main.height - 60,
          "DisableTrapBg"
        )
        .setInteractive()
        this.add
        .text(this.cameras.main.width / 2, 780, "Trap Reveal", {
            fontSize: "14px",
            fontFamily: "Space Grotesk",
            color: "#ffffff",
            align: "center",
        })
        .setOrigin(0.5, 0.5);

      const button3 = this.add
        .image(
          this.cameras.main.width / 2 + 100 + buttonSpacing,
          this.cameras.main.height - 60,
          "DisableTimeBg"
        )
        .setInteractive()
        this.add
        .text(this.cameras.main.width / 2 + 100 + buttonSpacing, 780, "Add Time", {
            fontSize: "14px",
            fontFamily: "Space Grotesk",
            color: "#ffffff",
            align: "center",
        })
        .setOrigin(0.5, 0.5);

      button1.on("pointerdown", () => {
        console.log("Button 1 clicked!");
      });

      button2.on("pointerdown", () => {
        console.log("Button 2 clicked!");
      });

      button3.on("pointerdown", () => {
        console.log("Button 3 clicked!");
      });
  },

  update: function () {},
};

export default BattleFooter;
