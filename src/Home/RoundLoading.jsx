const RoundLoading = {
  key: "RoundLoading",
  preload: function () {
    // this.load.setPath("assets");
    const assets = [
      "bg",
      "card",
      "match-bg",
      "logo-background",
      "logo",
      "progressbar",
      "confirmbutton",
      "player1",
    ];
    assets.forEach((asset) => this.load.image(asset, `${asset}.png`));

    this.load.spritesheet(`round-loading${this.registry.get("currentRound") + 1}`, "home-background.png", {
      frameWidth: 5760 / 6,
      frameHeight: 5400 / 10,
    });
    this.load.image("player1", "player1.png");
  },
  
  create: function () {
    this.anims.create({
      key: "roundLoadingAnim",
      frames: this.anims.generateFrameNumbers(`round-loading${this.registry.get("currentRound") + 1}`, {
        start: 0,
        end: 59,
      }),
      frameRate: 30,
      repeat: -1,
    });
    const homeGif = this.add
      .sprite(200, 400, `round-loading${this.registry.get("currentRound") + 1}`)
      .play("roundLoadingAnim");
    homeGif.setScale(0.43);

    this.add
      .text(200, 380, `Round ${this.registry.get("currentRound") + 1}`, {
        fontSize: "28px",
        fontFamily: "Space Grotesk",
        color: "#ffffff",
        align: "center",
      })
      .setOrigin(0.5, 0.5);
    const roundTitle = [
      "2 tiles have been revealed.\n1 mystery tile has been added to the Grid.\nThere are 2 hidden traps. Beware!",
      "A reward tile has been added to the Grid.\nGood luck!",
      "is starting.\nGet Ready",
      "Half Time\nThe other player will now go first.",
      "A reward tile has been added to the Grid.\nGood luck!",
      "is starting.\nGet Ready",
      "Sudden Death\nA winner must be crowned",
    ];
    
    this.add
      .text(200, 430, roundTitle[this.registry.get("currentRound")], {
        fontSize: "20px",
        fontFamily: "Space Grotesk",
        color: "#ffffff",
        align: "center",
        // wordWrap: { width: 400, useAdvancedWrap: true },
      })
      .setOrigin(0.5, 0.5);

    // this.add
    //   .text(200, 54, "Ending...", {
    //     fontSize: "18px",
    //     fontFamily: "Space Grotesk",
    //     color: "#ffffff",
    //     align: "center",
    //   })
    //   .setOrigin(0.5, 0.5);

    this.time.delayedCall(4000, () => {
      this.scene.stop(`Round${this.registry.get("currentRound")}`);
      this.scene.start(`Round${this.registry.get("currentRound") + 1}`);
    });
  },
  update: function () {},
};

export default RoundLoading;
