const Victory = {
  key: "Victory",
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
      "victory",
      "rematch",
      "nextmatch",
      "victoryLabel"
    ];
    assets.forEach((asset) => this.load.image(asset, `${asset}.png`));
    this.load.video("loading", "loading.mp4");
    this.load.spritesheet("home-background", "home-background.png", {
      frameWidth: 5760 / 6,
      frameHeight: 5400 / 10,
    });
    this.load.image("player1", "player1.png");
  },
  create: function () {
    // this.add.image(200, 400, "victory");
    const video = this.add.video(200, 400, 'loading').setOrigin(0.5, 0.5);
    video.setDisplaySize(110, 120);
    video.play(true);
    video.on("complete", () => {
      console.log("completed playing video")
    }, this)
    this.add.image(200, 350, "victoryLabel");

    let counter = 5;

    const counterText = this.add
      .text(200, 390, `Exit to Home in ${counter}`, {
        fontSize: "20px",
        fontFamily: "Arial",
        color: "#ffffff",
        align: "center",
      })
      .setOrigin(0.5, 0.5);

    this.time.addEvent({
      delay: 1000,
      callback: () => {
        if (counter > 0) {
          counter--;
          counterText.setText(`Exit to Home in ${counter}`);
        } else {
          this.scene.stop(`Round${this.registry.get('currentRound')}`)
          this.scene.start("Home");
        }
      },
      loop: true,
    });

    const rematchButton = this.add.image(100, 470, "rematch");
    rematchButton.setInteractive();
    rematchButton.on("pointerdown", () => {
      this.scene.stop(`Round${this.registry.get('currentRound')}`)
      this.scene.start("Matching");
    });
    const nextMatchButton = this.add.image(300, 470, "nextmatch");
    nextMatchButton.setInteractive();
    nextMatchButton.on("pointerdown", () => {
      this.scene.stop(`Round${this.registry.get('currentRound')}`)
      this.scene.start("Matching");
    });
    this.time.delayedCall(2000, () => {
      // this.scene.stop("Matching");
      // this.scene.start("MatchingFound");
    });
  },
  update: function () {},
};

export default Victory;
