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
      "arrowleft",
    ];
    assets.forEach((asset) => this.load.image(asset, `${asset}.png`));

    this.load.spritesheet("home-background", "home-background.png", {
      frameWidth: 5760 / 6,
      frameHeight: 5400 / 10,
    });
  },
  create: function () {
    const CardContainer = this.add.container(0, 0);
    const Card = this.add.image(200, 400, "card");
    const prevButton = this.add.image(50, 290, "arrowleft");
    prevButton.setInteractive();
    prevButton.on("pointerdown", () => {
      this.scene.stop("SelectWager");
      this.scene.launch("DepositedCard");
    });
    this.add
      .text(200, 290, "Select your wager", {
        fontSize: "24px",
        fontFamily: "Arial",
        color: "#ffffff",
        align: "center",
      })
      .setOrigin(0.5, 0.5);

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
      CardContainer.setVisible(false);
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
    button2.on("pointerdown", () => {});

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
    button3.on("pointerdown", () => {});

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
    button4.on("pointerdown", () => {});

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
  },
};

export default SelectWager;
