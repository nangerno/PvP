const RoundLoading = {
  key: "RoundLoading",
  preload: function () {
    // this.load.setPath("assets");
    const assets = [
      "bg",
      "card",
      "selectwagertext",
      "match-bg",
      "logo-background",
      "logo",
      "progressbar",
      "confirmbutton",
      "player1",
    ];
    assets.forEach((asset) => this.load.image(asset, `${asset}.png`));

    this.load.spritesheet("home-background", "home-background.png", {
      frameWidth: 5760 / 6,
      frameHeight: 5400 / 10,
    });
    this.load.image("player1", "player1.png");
  },
  create: function () {
    // const Bg = this.add.image(200, 400, "battlebg");
    // Bg.setDisplaySize(this.cameras.main.width, this.cameras.main.height);
    // const BattleBanner = this.add.image(200, 20, "battlebanner");
    // BattleBanner.setDisplaySize(this.cameras.main.width, 120);
    // this.add
    //   .text(200, 30, `Round ${this.registry.get("currentRound")}`, {
    //     fontSize: "24px",
    //     fontFamily: "Arial",
    //     color: "#ffffff",
    //     align: "center",
    //   })
    //   .setOrigin(0.5, 0.5);
    this.anims.create({
      key: "roundLoadingAnim",
      frames: this.anims.generateFrameNumbers("home-background", {
        start: 0,
        end: 59,
      }),
      frameRate: 30,
      repeat: -1,
    });
    const homeGif = this.add
      .sprite(200, 400, "home-background")
      .play("roundLoadingAnim");
    homeGif.setScale(0.43);

    this.add
      .text(200, 400, `Round ${this.registry.get("currentRound") + 1}`, {
        fontSize: "28px",
        fontFamily: "Arial",
        color: "#ffffff",
        align: "center",
      })
      .setOrigin(0.5, 0.5);
    const roundTitle = [
      "2 tiles are revealed!",
      "A Reward tile has been added!",
      "2 hidden trap tiles have been added!",
      "is starting. Get Ready!",
      "A Reward tile has been added!",
    ];
    this.add
      .text(200, 430, roundTitle[this.registry.get("currentRound")], {
        fontSize: "20px",
        fontFamily: "Arial",
        color: "#ffffff",
        align: "center",
      })
      .setOrigin(0.5, 0.5);

    // this.add
    //   .text(200, 54, "Ending...", {
    //     fontSize: "18px",
    //     fontFamily: "Arial",
    //     color: "#ffffff",
    //     align: "center",
    //   })
    //   .setOrigin(0.5, 0.5);

    this.time.delayedCall(2000, () => {
      this.scene.stop(`Round${this.registry.get("currentRound")}`);
      this.scene.start(`Round${this.registry.get("currentRound") + 1}`);
    });
  },
  update: function () {},
};

export default RoundLoading;
