const Matching = {
  key: "Matching",
  preload: function () {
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
    const Bg = this.add.image(200, 400, "bg");
    Bg.setDisplaySize(this.cameras.main.width, this.cameras.main.height);

    this.add.image(200, 70, "logo-background");
    const logo = this.add.image(200, 40, "logo");
    logo.setScale(0.3);
    this.add
      .text(200, 90, "Keep The Stakes Wild", {
        fontSize: "16px",
        fontFamily: "Arial",
        color: "#ffd04a",
        align: "center",
      })
      .setOrigin(0.5, 0.5);
      
    // Main menu
    const menuBackground = this.add.image(200, 770, "menu");
    menuBackground.setDisplaySize(this.cameras.main.width + 50, 150);
    const menuContainer = this.add.container(200, 770);
    const iconWidth = 64;
    const totalIcons = 5;
    const spacing =
      (this.cameras.main.width - totalIcons * iconWidth) / (totalIcons + 1);

    for (let i = 0; i < totalIcons; i++) {
      const x =
        -this.cameras.main.width / 2 +
        spacing +
        i * (iconWidth + spacing) +
        iconWidth / 2;
      const y = -10;
      const icon = this.add
        .image(x, y, `menu${i + 1}`)
        .setDisplaySize(iconWidth, iconWidth);
      icon.setInteractive();
      icon.on("pointerdown", () => {
        console.log(`menu ${i + 1} clicked!`);
      });
      menuContainer.add(icon);
    }

    const MatchBg = this.add.image(200, 400, "match-bg");
    MatchBg.setDisplaySize(this.cameras.main.width, this.cameras.main.height);

    this.anims.create({
      key: "matchingAnim",
      frames: this.anims.generateFrameNumbers("home-background", {
        start: 0,
        end: 59,
      }),
      frameRate: 60,
      repeat: -1,
    });
    const homeGif = this.add
      .sprite(200, 400, "home-background")
      .play("matchingAnim");
    homeGif.setScale(0.43);

    const matchingText = this.add
      .text(200, 400, "Matching...", {
        fontSize: "28px",
        fontFamily: "Arial",
        color: "#ffffff",
        align: "center",
      })
      .setOrigin(0.5, 0.5);

    this.time.delayedCall(5000, () => {
      this.scene.stop("Matching");
      this.scene.start("MatchingFound");
    });
  },
  update: function () {},
};

export default Matching;
