const SelectWager = {
  key: "SelectWager",
  preload: function () {
    const assets = [
      "card",
      "arrowleft",
    ];
    assets.forEach((asset) => this.load.image(asset, `${asset}.png`));
  },
  create: function () {
    this.add.image(200, 400, "card");
    const prevButton = this.add.image(50, 290, "arrowleft");
    prevButton.setInteractive();
    prevButton.on("pointerdown", () => {
      this.scene.stop("SelectWager");
      this.scene.launch("DepositedCard");
    });
    this.add
      .text(200, 290, "Select your wager", {
        fontSize: "24px",
        fontFamily: "Space Grotesk",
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
    this.add
      .text(43 + 75, 330 + 43.5, "10,000 TLY", {
        fontSize: "20px",
        fontFamily: "Space Grotesk",
        color: "#ffffff",
        align: "center",
      })
      .setOrigin(0.5, 0.5);
    button1.on("pointerdown", () => {
      this.scene.stop("SelectWager");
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
    this.add
      .text(205 + 75, 330 + 43.5, "25,000 TLY", {
        fontSize: "20px",
        fontFamily: "Space Grotesk",
        color: "#ffffff",
        align: "center",
      })
      .setOrigin(0.5, 0.5);
    button2.on("pointerdown", () => {
      this.scene.stop("SelectWager");
      this.scene.launch("PlaceWager");
    });
    button2.on("pointerover", () => {
      graphics2.clear();
      graphics2.fillStyle(0x12bbcb, 1);
      graphics2.fillRoundedRect(205, 330, 150, 87, 20);
    });
    button2.on("pointerout", () => {
      graphics2.clear();
      graphics2.fillStyle(0x12bbcb, 0.5);
      graphics2.fillRoundedRect(205, 330, 150, 87, 20);
    });

    // Button 3 (50,000 TLY)
    const graphics3 = this.add.graphics();
    graphics3.fillStyle(0x12bbcb, 0.5);
    graphics3.fillRoundedRect(43, 430, 150, 87, 20);
    const button3 = this.add
      .zone(43, 430, 150, 87)
      .setOrigin(0)
      .setInteractive();
    this.add
      .text(43 + 75, 430 + 43.5, "50,000 TLY", {
        fontSize: "20px",
        fontFamily: "Space Grotesk",
        color: "#ffffff",
        align: "center",
      })
      .setOrigin(0.5, 0.5);
    button3.on("pointerdown", () => {
      this.scene.stop("SelectWager");
      this.scene.launch("PlaceWager");
    });
    button3.on("pointerover", () => {
      graphics3.clear();
      graphics3.fillStyle(0x12bbcb, 1);
      graphics3.fillRoundedRect(43, 430, 150, 87, 20);
    });
    button3.on("pointerout", () => {
      graphics3.clear();
      graphics3.fillStyle(0x12bbcb, 0.5);
      graphics3.fillRoundedRect(43, 430, 150, 87, 20);
    });


    // Button 4 (100,000 TLY)
    const graphics4 = this.add.graphics();
    graphics4.fillStyle(0x12bbcb, 0.5);
    graphics4.fillRoundedRect(205, 430, 150, 87, 20);
    const button4 = this.add
      .zone(205, 430, 150, 87)
      .setOrigin(0)
      .setInteractive();
    this.add
      .text(205 + 75, 430 + 43.5, "100,000 TLY", {
        fontSize: "20px",
        fontFamily: "Space Grotesk",
        color: "#ffffff",
        align: "center",
      })
      .setOrigin(0.5, 0.5);
    button4.on("pointerdown", () => {
      this.scene.stop("SelectWager");
      this.scene.launch("PlaceWager");
    });
    button4.on("pointerover", () => {
      graphics4.clear();
      graphics4.fillStyle(0x12bbcb, 1);
      graphics4.fillRoundedRect(205, 430, 150, 87, 20);
    });
    button4.on("pointerout", () => {
      graphics4.clear();
      graphics4.fillStyle(0x12bbcb, 0.5);
      graphics4.fillRoundedRect(205, 430, 150, 87, 20);
    });

  },
};

export default SelectWager;
