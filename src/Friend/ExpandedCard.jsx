const ExpandedCard = {
    key: "ExpandedCard",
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
        "player2",
        "home-background",
        "battlebg",
        "battlebanner",
        "question",
        "arrowleft",
        "hourlass",
        "unreveal",
        "mystery",
        "coinhead",
        "cointail",
        "red",
        "blue",
        "coinhead",
        "cointail",
        "abilityButton1",
        "abilityButton2",
        "abilityButton3",
        "roundtrap",
        "roundmystery",
        "databg",
        "leaderBoardIcon",
        "moreIcon",
        "totalPlayedGameCard",
        "totalUserCard",
        "totalUserCard (2)",
        "gameController",
        "userIcon",
        "dashCard",
        "highlighted2",
        "dashboardIcon",
        "highlighted4",
        "ReferralCard",
        "AddressBookTabs",
        "inviteButton",
        "roadMap",
        "InsertIcon",
        "friendIcon",
        "ExpandedCard",
        "inviteOneIcon",
      ];
      assets.forEach((asset) => this.load.image(asset, `${asset}.png`));
    },
    create: function () {
        let inviteNum = 1;

      this.add.image(200, 400, "ExpandedCard");
      this.add.image(60, 30, "AddressBookTabs");
      this.add
        .text(135, 30, "Total friends:", {
          fontSize: "20px",
          fontFamily: "Space Grotesk",
          color: "#ffffff",
          align: "center",
        })
        .setOrigin(0.5, 0.5);
        this.add
        .text(350, 30, `${inviteNum}`, {
          fontSize: "20px",
          fontFamily: "Space Grotesk",
          color: "#ffffff",
          align: "center",
        })
        .setOrigin(0.5, 0.5);
      this.add
        .text(145, 70, "Earn exciting rewards for each", {
          fontSize: "14px",
          fontFamily: "Space Grotesk",
          color: "#ffffff",
          align: "center",
        })
        .setOrigin(0.5, 0.5);
        this.add
        .text(118, 95, "milestones you reach!", {
          fontSize: "14px",
          fontFamily: "Space Grotesk",
          color: "#ffffff",
          align: "center",
        })
        .setOrigin(0.5, 0.5);
        this.add.dom(40, 120).createFromHTML(`
          <div id="scrollable-table">
              <table style="width: 100%;">
                  <thead>
                      <tr>
                          <th>No.</th>
                          <th>Username</th>
                          <th>Request battle</th>
                      </tr>
                  </thead>
                  <tbody>
                    <tr><td>1</td><td>Example long name...</td><td style="text-align:right;"><img src="Sword.png" alt="Battle" width="30" height="30"></td></tr>
                    <tr><td>1</td><td>Example long name...</td><td style="text-align:right;"><img src="Sword.png" alt="Battle" width="30" height="30"></td></tr>
                    <tr><td>1</td><td>Example long name...</td><td style="text-align:right;"><img src="Sword.png" alt="Battle" width="30" height="30"></td></tr>
                    <tr><td>1</td><td>Example long name...</td><td style="text-align:right;"><img src="Sword.png" alt="Battle" width="30" height="30"></td></tr>
                    <tr><td>1</td><td>Example long name...</td><td style="text-align:right;"><img src="Sword.png" alt="Battle" width="30" height="30"></td></tr>
                    <tr><td>1</td><td>Example long name...</td><td style="text-align:right;"><img src="Sword.png" alt="Battle" width="30" height="30"></td></tr>
                  </tbody>
              </table>
          </div>
      `);
        const inviteButton = this.add.image(300, 80, "inviteButton");
        inviteButton.setInteractive();
        inviteButton.on("pointerdown", () => {
            this.scene.stop("ExpandedCard");
            this.scene.launch("ReferralCard");
        })

        

        this.add.image(200, 600, "roadMap");
        const insertButton = this.add.image(120, 500, "InsertIcon");
        if(inviteNum == 1) {
            insertButton.setVisible(false);
            this.add.image(200, 485, "inviteOneIcon");
        }
        this.add.image(280, 570, "friendIcon");
        this.add.image(120, 660, "friendIcon");
        this.add.image(280, 710, "friendIcon");

    },
  };
  
  export default ExpandedCard;
  