const Defeat = {
  key: "Defeat",
  preload: function () {
    const assets = [
      "rematch",
      "nextmatch",
      "defeatLabel"
    ];
    assets.forEach((asset) => this.load.image(asset, `${asset}.png`));
    this.load.video("loading", "loading.mp4");
  },
  create: function () {
    const graphics = this.add.graphics();
    graphics.fillStyle(0x000000, 0.5);
    graphics.fillRect(0, 0, 400, 800);
    const video = this.add.video(200, 400, 'loading').setOrigin(0.5, 0.5);
    video.setDisplaySize(110, 120);
    video.setTint(0x808080);
    video.play(true);
    video.on("complete", () => {
      console.log("completed playing video")
    }, this)
    
    this.add
    .text(200, 370, "DEFEAT", {
      fontSize: "bold 48px",
      fontFamily: "Space Grotesk",
      color: "#ffffff",
      align: "center",
      
    })
    .setOrigin(0.5, 0.5)
    .setShadow(2, 2, "#23CD75", 10);


    let counter = 5;

    const counterText = this.add
      .text(200, 410, `Exit to Home in ${counter}`, {
        fontSize: "20px",
        fontFamily: "Space Grotesk",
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
          this.scene.stop('BattleFooter');
          this.scene.start("Home");
        }
      },
      loop: true,
    });

    const rematchButton = this.add.image(110, 485, "rematch");
    rematchButton.setInteractive();
    rematchButton.on("pointerdown", () => {
      this.scene.stop("BattleFooter");
      this.scene.stop(`Round${this.registry.get('currentRound')}`);
      this.scene.start("Matching");
    });
    const nextMatchButton = this.add.image(290, 485, "nextmatch");
    nextMatchButton.setInteractive();
    nextMatchButton.on("pointerdown", () => {
      this.scene.stop(`Round${this.registry.get('currentRound')}`);
      this.scene.stop("BattleFooter");
      this.scene.start("Matching");
    });
    this.time.delayedCall(2000, () => {
      // this.scene.stop("Matching");
      // this.scene.start("MatchingFound");
    });
  },
  update: function () {},
};

export default Defeat;
