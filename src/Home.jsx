const Home = {
  key: "Home",
  preload: function () {
    // this.load.setPath("assets");
    const assets = [
      "bg", "card", "selectwagertext", "match-bg", "logo-background",
      "logo", "home-menu", "progressbar", "confirmbutton", "player1",
    ];
    assets.forEach(asset => this.load.image(asset, `${asset}.png`));
    
    this.load.spritesheet("home-background", "home-background.png", {
      frameWidth: 5760 / 6,
      frameHeight: 5400 / 10,
    });
    this.load.image("player1", "player1.png");
  },
  create: function () {
    this.scene.start("SelectWager");
  },
  update: function () {},
};

export default Home;
