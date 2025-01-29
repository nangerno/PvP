const LeaderBoard = {
  key: "LeaderBoard",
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
      "dashboardIcon",
      "totalPlayedGameCard",
      "totalUserCard",
      "totalUserCard (2)",
      "gameController",
      "userIcon",
      "dashCard",
      "highlighted2",
      "leaderboardCard",
      "filterIcon",
      "vectorIcon",
      "tableHeader",
      "tableRow",
      "highlightedRow",
    ];
    assets.forEach((asset) => this.load.image(asset, `${asset}.png`));
  },
  create: function () {
    this.add.image(200, 400, "leaderboardCard");
    const filterButton = this.add.image(340, 160, "filterIcon");
    const vectorButton = this.add.image(310, 160, "vectorIcon");
    this.add
      .text(130, 160, "Gridlock leaderboard", {
        fontSize: "18px",
        fontFamily: "Space Grotesk",
        color: "#ffffff",
        align: "center",
      })
      .setOrigin(0.5, 0.5);
      
    this.add.dom(40, 190).createFromHTML(`
      <div id="leaderboard-table-container">
          <table id="leaderboard-table" style="width: 100%;">
              <thead>
                  <tr>
                      <th>Rank</th>
                      <th>Username</th>
                      <th>Total points</th>
                  </tr>
              </thead>
              <tbody>
                <tr><td>1</td><td>Example long name...</td><td style="text-align:right;">120,0000</td></tr>
                <tr><td>2</td><td>Example long name...</td><td style="text-align:right;">120,0000</td></tr>
                <tr><td>3</td><td>Example long name...</td><td style="text-align:right;">120,0000</td></tr>
                <tr><td>4</td><td>Example long name...</td><td style="text-align:right;">120,0000</td></tr>
                <tr><td>5</td><td>Example long name...</td><td style="text-align:right;">120,0000</td></tr>
                <tr><td>6</td><td>Example long name...</td><td style="text-align:right;">120,0000</td></tr>
                <tr><td>7</td><td>Example long name...</td><td style="text-align:right;">120,0000</td></tr>
                <tr><td>99,999</td><td>You</td><td style="text-align:right;">120,0000</td></tr>         
              </tbody>
          </table>
      </div>
  `);
  },
};

export default LeaderBoard;
