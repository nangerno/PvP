const GuideScene = {
  key: "GuideScene",
  preload: function () {
    const assets = [
      "guide1",
      "guide2",
      "guide3",
      "guide4",
      "guide5",
      "DisableBeforeIcon",
      "ActiveBeforeIcon",
      "ActiveForwardIcon",
      "DisableForwardIcon",
      "Close",
    ];
    assets.forEach((asset) => this.load.image(asset, `${asset}.png`));
  },
  create: function () {
    this.scene.stop("Deposit");
    const Bg = this.add.image(200, 400, "guide1");
    Bg.setDisplaySize(this.cameras.main.width, this.cameras.main.height);
    this.add.image(30, 30, "DisableBeforeIcon");
    const beforeButton = this.add.image(30, 30, "ActiveBeforeIcon");
    beforeButton.setInteractive();
    const forwardButton = this.add.image(60, 30, "ActiveForwardIcon");
    forwardButton.setInteractive();
    this.add.image(60, 30, "DisableForwardIcon");
    const closeButton = this.add.image(370, 30, "Close");
    closeButton.setInteractive();

    this.add
      .text(200, 30, "How to play", {
        fontSize: "24px",
        fontFamily: "Space Grotesk",
        color: "#ffffff",
        align: "center",
      })
      .setOrigin(0.5, 0.5);

    let index = 1;
    forwardButton.on("pointerdown", () => {
      index++;
      if (index > 5) return;
      Bg.setTexture(`guide${index}`);
      Bg.setDisplaySize(this.cameras.main.width, this.cameras.main.height);
    });
    beforeButton.on("pointerdown", () => {
      index--;
      if (index <= 0) return;
      Bg.setTexture(`guide${index}`);
      Bg.setDisplaySize(this.cameras.main.width, this.cameras.main.height);
    });
    closeButton.on("pointerdown", () => {
      this.scene.stop("GuideScene");
      this.scene.start("DepositedCard");
    });
  },
};

export default GuideScene;
