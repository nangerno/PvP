const Matching = {
  key: "Matching",
  preload: function () {
    // this.load.setPath("assets");
    const assets = [
      "bg",
      "card",
      "selectwagertext",
      "match-bg",
      "logo-background",
      "logo",
      "home-menu",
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
    const Bg = this.add.image(200, 400, "bg");
    Bg.setDisplaySize(this.cameras.main.width, this.cameras.main.height);
    
    this.add.image(200, 70, "logo-background");
    const logo = this.add.image(200, 40, "logo");
    logo.setScale(0.3);
    this.add
      .text(200, 90, "Keep The Stacks Wild", {
        fontSize: "16px",
        fontFamily: "Arial",
        color: "#ffd04a",
        align: "center",
      })
      .setOrigin(0.5, 0.5);
    
    this.add.image(200, 760, "home-menu");

    const MatchBg = this.add.image(200, 400, "match-bg");
    MatchBg.setDisplaySize(this.cameras.main.width, this.cameras.main.height);

    this.anims.create({
      key: "homeBackgroundAnim",
      frames: this.anims.generateFrameNumbers("home-background", {
        start: 0,
        end: 59,
      }),
      frameRate: 30,
      repeat: -1,
    });
    const homeGif = this.add
      .sprite(200, 400, "home-background")
      .play("homeBackgroundAnim");
    homeGif.setScale(0.43);

    const matchingText = this.add
      .text(200, 400, "Matching...", {
        fontSize: "28px",
        fontFamily: "Arial",
        color: "#ffffff",
        align: "center",
      })
      .setOrigin(0.5, 0.5);
      
    this.time.delayedCall(2000, () => {
      this.scene.stop("Matching");
      this.scene.start("MatchingFound");
    });
  },
  update: function () {},
};

export default Matching;
