const Home = {
  key: "Home",
  preload: function () {
    const assets = [
      "bg",
      "card",
      "match-bg",
      "logo-background",
      "logo",
      "progressbar",
      "confirmbutton",
      "player1",
    ];
    assets.forEach((asset) => this.load.image(asset, `${asset}.png`));
  },
  create: function () {
    console.log("is desktop?", this.sys.game.device.os.desktop);
    this.scene.start("DepositScene");
  },
  update: function () {},
};

export default Home;