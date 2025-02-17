const TxCard = {
    key: "TxCard",
    preload: function () {
      const assets = [
        "TxCard",
        "TxTabs",
        "ClockCounterClockwise",
        "tableRow",
        "player1",
        "successButton",
        "failButtonBg",
      ];
      assets.forEach((asset) => this.load.image(asset, `${asset}.png`));
    },
    create: function () {
      this.add.image(200, 670, "TxCard");
      this.add.image(80, 505, "ClockCounterClockwise");
      this.add
      .text(210, 505, "Transaction History", {
        fontSize: "24px",
        fontFamily: "Space Grotesk",
        color: "#ffffff",
        align: "center",
      })
      .setOrigin(0.5, 0.5);
      this.add.image(200, 550, "TxTabs");
      const TxList = ["Deposits", "Withdrawals", "Battles"];
      const xStart = 85;
      let currentActiveText = null;
      const xCord = [85, 208, 320]
      TxList.forEach((value, index) => {
        let TxObject = this.add
          .text(xCord[index], 550, value, {
            fontSize: "21px",
            fontFamily: "Space Grotesk",
            color: "#ffffff",
            align: "center",
          })
          .setOrigin(0.5, 0.5);
      
        TxObject.setInteractive();
      
        TxObject.on('pointerdown', () => {
          if (currentActiveText && currentActiveText !== TxObject) {
            currentActiveText.setShadow(0, 0, null, 0);
          }
          if (currentActiveText !== TxObject) {
            TxObject.setShadow(2, 2, '#23CD75', 10); 
            currentActiveText = TxObject;         
            
          } else {
            TxObject.setShadow(0, 0, null, 0);     
            currentActiveText = null; 
          }
          switch(index) {
            case 0: {
              depositContainer.setVisible(true);
              withdrawContainer.setVisible(false);
              battleContainer.setVisible(false);
              break;
            }
            case 1: {
              depositContainer.setVisible(false);
              withdrawContainer.setVisible(true);
              battleContainer.setVisible(false);
              break;
            }
            case 2: {
              depositContainer.setVisible(false);
              withdrawContainer.setVisible(false);
              battleContainer.setVisible(true);
              break;
            }
            default: {
              depositContainer.setVisible(false);
              withdrawContainer.setVisible(false);
              battleContainer.setVisible(false);
            }
            break;
          }
        });
      });


      const depositContainer = this.add.container(0, 0).setVisible(false);
      const firstRowBg = this.add.image(200, 600, "tableRow");
      const firstRowText1 = this.add.text(100, 590, "Completed", {
        fontSize: "18px",
        fontFamily: "Space Grotesk",
        color: "#23CD75",
        align: "center",
      }).setOrigin(0.5, 0.5);
      const firstRowText2 = this.add.text(100, 610, "09 Jan 2025, 10:35", {
        fontSize: "10px",
        fontFamily: "Space Grotesk",
        color: "#ffffff",
        align: "center",
      }).setOrigin(0.5, 0.5);

      const successButton = this.add.image(285, 600, "successButton");
      const successButtonText = this.add.text(285, 600, "+10,000 TLY", {
        fontSize: "14px",
        fontFamily: "Space Grotesk",
        color: "#ffffff",
        align: "center",
      }).setOrigin(0.5, 0.5);


      const secondRowBg = this.add.image(200, 650, "tableRow");
      const secondRowText1 = this.add.text(80, 640, "Failed", {
        fontSize: "18px",
        fontFamily: "Space Grotesk",
        color: "#CD2323",
        align: "center",
      }).setOrigin(0.5, 0.5);
      const secondRowText2 = this.add.text(100, 660, "09 Jan 2025, 10:35", {
        fontSize: "10px",
        fontFamily: "Space Grotesk",
        color: "#ffffff",
        align: "center",
      }).setOrigin(0.5, 0.5);

      depositContainer.add([firstRowBg, firstRowText1, firstRowText2, successButton, successButtonText, secondRowBg, secondRowText1, secondRowText2, successButton, successButtonText])
      


      const withdrawContainer = this.add.container(0, 0).setVisible(false);
      const withDrawFirstRowBg = this.add.image(200, 600, "tableRow");
      const withDrawFirstRowText1 = this.add.text(100, 590, "Completed", {
        fontSize: "18px",
        fontFamily: "Space Grotesk",
        color: "#23CD75",
        align: "center",
      }).setOrigin(0.5, 0.5);
      const withDrawFirstRowText2 = this.add.text(100, 610, "09 Jan 2025, 10:35", {
        fontSize: "10px",
        fontFamily: "Space Grotesk",
        color: "#ffffff",
        align: "center",
      }).setOrigin(0.5, 0.5);

      const withDrawSuccessButton = this.add.image(285, 600, "successButton");
      const withDrawSuccessButtonText = this.add.text(285, 600, "-10,000 TLY", {
        fontSize: "14px",
        fontFamily: "Space Grotesk",
        color: "#ffffff",
        align: "center",
      }).setOrigin(0.5, 0.5);


      const withDrawSecondRowBg = this.add.image(200, 650, "tableRow");
      const withDrawSecondRowText1 = this.add.text(80, 640, "Failed", {
        fontSize: "18px",
        fontFamily: "Space Grotesk",
        color: "#CD2323",
        align: "center",
      }).setOrigin(0.5, 0.5);
      const withDrawSecondRowText2 = this.add.text(100, 660, "09 Jan 2025, 10:35", {
        fontSize: "10px",
        fontFamily: "Space Grotesk",
        color: "#ffffff",
        align: "center",
      }).setOrigin(0.5, 0.5);

      withdrawContainer.add([withDrawFirstRowBg, withDrawFirstRowText1, withDrawFirstRowText2, withDrawSuccessButton, withDrawSuccessButtonText, withDrawSecondRowBg, withDrawSecondRowText1, withDrawSecondRowText2])
    
      const battleContainer = this.add.container(0, 0).setVisible(false);
      const battleFirstRowBg = this.add.image(200, 600, "tableRow");
      const battleFirstRowText1 = this.add.text(80, 590, "Won", {
        fontSize: "18px",
        fontFamily: "Space Grotesk",
        color: "#23CD75",
        align: "center",
      }).setOrigin(0.5, 0.5);
      const battleFirstRowText2 = this.add.text(100, 610, "09 Jan 2025, 10:35", {
        fontSize: "10px",
        fontFamily: "Space Grotesk",
        color: "#ffffff",
        align: "center",
      }).setOrigin(0.5, 0.5);

      const battleSuccessButton = this.add.image(285, 600, "successButton");
      const battleSuccessButtonText = this.add.text(285, 600, "+10,000 TLY", {
        fontSize: "14px",
        fontFamily: "Space Grotesk",
        color: "#ffffff",
        align: "center",
      }).setOrigin(0.5, 0.5);


      const battleSecondRowBg = this.add.image(200, 650, "tableRow");
      const battleSecondRowText1 = this.add.text(80, 640, "Lost", {
        fontSize: "18px",
        fontFamily: "Space Grotesk",
        color: "#CD2323",
        align: "center",
      }).setOrigin(0.5, 0.5);
      const battleSecondRowText2 = this.add.text(100, 660, "09 Jan 2025, 10:35", {
        fontSize: "10px",
        fontFamily: "Space Grotesk",
        color: "#ffffff",
        align: "center",
      }).setOrigin(0.5, 0.5);
      const failButton = this.add.image(285, 650, "failButtonBg");
      const failButtonText = this.add.text(285, 650, "-10,000 TLY", {
        fontSize: "14px",
        fontFamily: "Space Grotesk",
        color: "#ffffff",
        align: "center",
      }).setOrigin(0.5, 0.5);
      battleContainer.add([battleFirstRowBg, battleFirstRowText1, battleFirstRowText2, battleSuccessButton, battleSuccessButtonText, battleSecondRowBg, battleSecondRowText1, battleSecondRowText2, failButton, failButtonText])




    },
  };
  
  export default TxCard;
  