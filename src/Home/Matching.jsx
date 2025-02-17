import socket from "../socket";

const Matching = {
  key: "Matching",
  preload: function () {
    const assets = ["match-bg"];
    assets.forEach((asset) => this.load.image(asset, `${asset}.png`));

    this.load.spritesheet("matching-anim", "home-background.png", {
      frameWidth: 5760 / 6,
      frameHeight: 5400 / 10,
    });
  },
  create: function () {
    
    const MatchBg = this.add.image(200, 400, "match-bg");
    MatchBg.setDisplaySize(this.cameras.main.width, this.cameras.main.height);

    this.anims.create({
      key: "matchingAnim",
      frames: this.anims.generateFrameNumbers("matching-anim", {
        start: 0,
        end: 59,
      }),
      frameRate: 60,
      repeat: -1,
    });
    const homeGif = this.add
      .sprite(200, 400, "matching-anim")
      .play("matchingAnim");
    homeGif.setScale(0.43);

    this.add
      .text(200, 400, "Matching...", {
        fontSize: "28px",
        fontFamily: "Space Grotesk",
        color: "#ffffff",
        align: "center",
      })
      .setOrigin(0.5, 0.5);
      
    socket.emit("play_request");
    socket.on("paired", (data) => {
      console.log(`Paired with: ${data.me} & ${data.opponent}`);
      this.registry.set("firstPlayerID", data.first_player);
      const secondPlayerID = data.me === data.first_player ? data.opponent : data.first_player;
      this.registry.set("secondPlayerID", secondPlayerID);
      socket.emit("message", { text: "We are now paired! Let's play!" });
      if (data.me !== data.opponent) {
        this.time.delayedCall(3000, () => {
          this.scene.stop("Matching");
          this.scene.launch("MatchingFound");

        });
      }
    });
  },
  update: function () {},
};

export default Matching;
