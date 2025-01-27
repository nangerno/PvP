const Home = {
  key: "Home",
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
    this.load.image("player1", "player1.png");
  },
  create: function () {
    console.log("is desktop?", this.sys.game.device.os.desktop);
    this.scene.start("Deposit");
    // this.scene.start("SelectWager");
  },
  update: function () {},
};

export default Home;
