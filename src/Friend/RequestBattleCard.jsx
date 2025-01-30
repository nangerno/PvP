const RequestBattleCard = {
    key: "RequestBattleCard",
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
        "requestBattleBg",
      ];
      assets.forEach((asset) => this.load.image(asset, `${asset}.png`));
    },
    create: function () {
      this.add.image(200, 400, "requestBattleBg");
      
      this.add
        .text(135, 190, "Total friends:", {
          fontSize: "20px",
          fontFamily: "Space Grotesk",
          color: "#ffffff",
          align: "center",
        })
        .setOrigin(0.5, 0.5);
        

    },
  };
  
  export default RequestBattleCard;
  