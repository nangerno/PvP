const SelectWager = {
  key: "SelectWager",
  preload: function () {
    const assets = [
      "bg",
      "card",
      "menu",
      "menu1",
      "menu2",
      "menu3",
      "menu4",
      "menu5",
      "highlighted1",
      "selectwagertext",
      "match-bg",
      "logo-background",
      "logo",
      "progressbar",
      "confirmbutton",
      "player1",
    ];
    assets.forEach((asset) => this.load.image(asset, `${asset}.png`));

    this.load.spritesheet("home-background", "home-background.png", {
      frameWidth: 5760 / 6,
      frameHeight: 5400 / 10,
    });
  },
  create: function () {
    // const Bg = this.add.image(200, 400, "bg");
    // Bg.setDisplaySize(this.cameras.main.width, this.cameras.main.height);
    // this.add.image(200, 70, "logo-background");
    // const logo = this.add.image(200, 40, "logo");
    // logo.setScale(0.3);
    // const LogoText = this.add.text(200, 90, "Keep The Stakes Wild", {
    //   fontSize: "16px",
    //   fontFamily: "Arial",
    //   color: "#ffd04a",
    //   align: "center",
    // });
    // LogoText.setOrigin(0.5, 0.5);

    const CardContainer = this.add.container(0, 0);
    const Card = this.add.image(200, 400, "card");
    const SelectWagerText = this.add.image(200, 300, "selectwagertext");


    // Button 1 (10,000 TLY)
    const graphics1 = this.add.graphics();
    graphics1.fillStyle(0x12bbcb, 0.5);
    graphics1.fillRoundedRect(43, 330, 150, 87, 20);
    const button1 = this.add
      .zone(43, 330, 150, 87)
      .setOrigin(0)
      .setInteractive();
    const text1 = this.add
      .text(43 + 75, 330 + 43.5, "10,000 TLY", {
        fontSize: "20px",
        fontFamily: "Arial",
        color: "#ffffff",
        align: "center",
      })
      .setOrigin(0.5, 0.5);
    button1.on("pointerdown", () => {
      console.log("Button 1 clicked!");
      CardContainer.setVisible(false);
      // this.scene.start("Matching");
      this.scene.launch("PlaceWager");
    });
    button1.on("pointerover", () => {
      graphics1.clear();
      graphics1.fillStyle(0x12bbcb, 1);
      graphics1.fillRoundedRect(43, 330, 150, 87, 20);
    });
    button1.on("pointerout", () => {
      graphics1.clear();
      graphics1.fillStyle(0x12bbcb, 0.5);
      graphics1.fillRoundedRect(43, 330, 150, 87, 20);
    });

    // Button 2 (25,000 TLY)
    const graphics2 = this.add.graphics();
    graphics2.fillStyle(0x12bbcb, 0.5);
    graphics2.fillRoundedRect(205, 330, 150, 87, 20);
    const button2 = this.add
      .zone(205, 330, 150, 87)
      .setOrigin(0)
      .setInteractive();
    const text2 = this.add
      .text(205 + 75, 330 + 43.5, "25,000 TLY", {
        fontSize: "20px",
        fontFamily: "Arial",
        color: "#ffffff",
        align: "center",
      })
      .setOrigin(0.5, 0.5);
    button2.on("pointerdown", () => {
      console.log("Button 2 clicked!");
    });

    // Button 3 (50,000 TLY)
    const graphics3 = this.add.graphics();
    graphics3.fillStyle(0x12bbcb, 0.5);
    graphics3.fillRoundedRect(43, 430, 150, 87, 20);
    const button3 = this.add
      .zone(43, 430, 150, 87)
      .setOrigin(0)
      .setInteractive();
    const text3 = this.add
      .text(43 + 75, 430 + 43.5, "50,000 TLY", {
        fontSize: "20px",
        fontFamily: "Arial",
        color: "#ffffff",
        align: "center",
      })
      .setOrigin(0.5, 0.5);
    button3.on("pointerdown", () => {
      console.log("Button 3 clicked!");
    });

    // Button 4 (100,000 TLY)
    const graphics4 = this.add.graphics();
    graphics4.fillStyle(0x12bbcb, 0.5);
    graphics4.fillRoundedRect(205, 430, 150, 87, 20);
    const button4 = this.add
      .zone(205, 430, 150, 87)
      .setOrigin(0)
      .setInteractive();
    const text4 = this.add
      .text(205 + 75, 430 + 43.5, "100,000 TLY", {
        fontSize: "20px",
        fontFamily: "Arial",
        color: "#ffffff",
        align: "center",
      })
      .setOrigin(0.5, 0.5);
    button4.on("pointerdown", () => {
      console.log("Button 4 clicked!");
    });

    CardContainer.add([
      Card,
      SelectWagerText,
      graphics1,
      button1,
      text1,
      graphics2,
      button2,
      text2,
      graphics3,
      button3,
      text3,
      graphics4,
      button4,
      text4,
    ]);

    // Main menu
    // const menuBackground = this.add.image(200, 770, "menu");
    // menuBackground.setDisplaySize(this.cameras.main.width + 50, 150);
    // const menuContainer = this.add.container(200, 770);
    // const iconWidth = 64;
    // const totalIcons = 5;
    // const spacing =
    //   (this.cameras.main.width - totalIcons * iconWidth) / (totalIcons + 1);

    // for (let i = 0; i < totalIcons; i++) {
    //   const x =
    //     -this.cameras.main.width / 2 +
    //     spacing +
    //     i * (iconWidth + spacing) +
    //     iconWidth / 2;
    //   const y = -10;
    //   const icon = this.add
    //     .image(x, y, (i==0)?`highlighted${i + 1}`:`menu${i + 1}`)
    //     .setDisplaySize(iconWidth, iconWidth);
    //   icon.setInteractive();
    //   icon.on("pointerdown", () => {
    //     console.log(`menu ${i + 1} clicked!`);
    //     if(i==1) this.scene.start("Dash");
    //   });
    //   menuContainer.add(icon);
    // }
  },
  update: function () {},
};

export default SelectWager;
