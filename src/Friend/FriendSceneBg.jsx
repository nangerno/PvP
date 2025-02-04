const FriendSceneBg = {
    key: "FriendSceneBg",
    preload: function () {
      const assets = [
        "databg",
      ];
      assets.forEach((asset) => this.load.image(asset, `${asset}.png`));
    },
    create: function () {
      const Bg = this.add.image(200, 400, "databg");
      Bg.setDisplaySize(this.cameras.main.width, this.cameras.main.height);

      this.add
      .text(145, 40, "Gridlock Referral", {
        fontSize: "30px",
        fontFamily: "Space Grotesk",
        color: "#ffffff",
        align: "center",
      })
      .setOrigin(0.5, 0.5);

    },
  };
  
  export default FriendSceneBg;
  