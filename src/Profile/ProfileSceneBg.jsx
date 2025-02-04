const ProfileSceneBg = {
    key: "ProfileSceneBg",
    preload: function () {
      const assets = [
        "databg",

      ];
      assets.forEach((asset) => this.load.image(asset, `${asset}.png`));
    },
    create: function () {
      const Bg = this.add.image(200, 400, "databg");
      Bg.setDisplaySize(this.cameras.main.width, this.cameras.main.height);
    },
  };
  
  export default ProfileSceneBg;
  