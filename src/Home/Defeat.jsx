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
    video.play(true);
    video.on("complete", () => {
      console.log("completed playing video")
    }, this)
    this.add.image(200, 350, "defeatLabel");

    let counter = 5;

    const counterText = this.add
      .text(200, 390, `Exit to Home in ${counter}`, {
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

    const rematchButton = this.add.image(100, 470, "rematch");
    rematchButton.setInteractive();
    rematchButton.on("pointerdown", () => {
      this.scene.stop("PlaceWager");
      this.scene.stop("AcceptWager");
      this.scene.stop("WaitingRoomCard");
      this.scene.stop("DepositCard");
      this.scene.stop("DepositedCard");
      this.scene.stop("DepositQR");
      this.scene.stop("Deposit");
      this.scene.stop("BattleFooter");
      this.scene.stop("MatchingFound");
      this.scene.stop(`Round${this.registry.get('currentRound')}`);
      this.scene.start("Matching");
    });
    const nextMatchButton = this.add.image(300, 470, "nextmatch");
    nextMatchButton.setInteractive();
    nextMatchButton.on("pointerdown", () => {
      this.scene.stop(`Round${this.registry.get('currentRound')}`);
      this.scene.stop("PlaceWager");
      this.scene.stop("AcceptWager");
      this.scene.stop("WaitingRoomCard");
      this.scene.stop("DepositCard");
      this.scene.stop("DepositedCard");
      this.scene.stop("DepositQR");
      this.scene.stop("Deposit");
      this.scene.stop("BattleFooter");
      this.scene.stop("MatchingFound");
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
