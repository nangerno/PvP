import * as CryptoJS from 'crypto-js';
import socket from '../../socket';

const DepositCard = {
    key: "DepositCard",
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
        "match-bg",
        "logo-background",
        "logo",
        "progressbar",
        "confirmbutton",
        "player1",
        "depositLogo",
        "copyIcon",
        "depositCardHeader",
        "depositCardBg",
        "depositCardLogo",
        "depositButton",
        "depositTabs",
        "depositQR",
        "ArrowClockwise",
        "blueButtonBg",
        "whiteButtonBg",
        "ConnectWalletBtn"
      ];
      assets.forEach((asset) => this.load.image(asset, `${asset}.png`));
    },
    create: function () {
      const testing = true;
      
      this.registry.set("userID", " N / A ");
      this.registry.set("walletAddress", "0x000000000000000000000000000000000000000000");
      this.registry.set("userName", "Mark");
      
      this.add.image(130, 170, "depositLogo");
      this.add.text(160, 150, "GRIDLOCK", {
        fontSize: "24px",
        fontFamily: "Space Grotesk",
        color: "#ffffff",
        align: "center",
      });
      const userID = this.add.text(160, 180, `User ID: ${this.registry.get("userID")}`, {
        fontSize: "13px",
        fontFamily: "Space Grotesk",
        color: "#ffffff",
        align: "center",
      });
      const copyIcon = this.add.image(285, 185, "copyIcon").setVisible(false);
      copyIcon.setInteractive();
      copyIcon.on("pointerdown", async () => {
        await navigator.clipboard.writeText(this.registry.get("userID"));
      });

      // Deposit Card
      this.add.image(200, 400, "depositCardBg");
      this.add.image(70, 260, "depositCardLogo");
      this.add.text(110, 240, this.registry.get("userName"), {
        fontSize: "18px",
        fontFamily: "Space Grotesk",
        color: "#ffffff",
        align: "center",
      });
      this.add.text(110, 260, "0 TLY", {
        fontSize: "22px",
        fontFamily: "Space Grotesk",
        color: "#ffffff",
        align: "center",
      });
      this.add.image(300, 260, "ArrowClockwise");
      this.add.image(340, 260, "player1");
      this.add.image(200, 380, "depositTabs");
      
      let TLY = true;
      const updateTextAndButtons = () => {
        messageText.setText(
          TLY
            ? "You need to have at least 10,000 TLY to start playing."
            : "TLY LP Tokens are only for staking. After depositing \nTLP LP tokens, proceed to the Stake tab."
        );
  
        TLYButton.setColor(TLY ? "#ffffff" : "rgba(255,255,255,0.5)");
        TLYLPButton.setColor(!TLY ? "#ffffff" : "rgba(255,255,255,0.5)");
      }
  
      const messageText = this.add.text(50, 320, "", {
        fontSize: "12px",
        fontFamily: "Space Grotesk",
        color: "#DA5E5E",
        align: "center",
      });
  
      const TLYButton = this.add.text(160, 370, "TLY", {
        fontSize: "18px",
        fontFamily: "Space Grotesk",
        align: "center",
      })
      TLYButton.setInteractive();
  
      const TLYLPButton = this.add.text(198, 370, "TLY LP", {
        fontSize: "18px",
        fontFamily: "Space Grotesk",
        align: "center",
      });
      TLYLPButton.setInteractive();
      TLYButton.on("pointerdown", () => {
        TLY = !TLY;
        updateTextAndButtons();
      });
  
      TLYLPButton.on("pointerdown", () => {
        TLY = !TLY;
        updateTextAndButtons();
      });
  
      updateTextAndButtons();

      const connectWalletBtn = this.add.image(200, 450, "ConnectWalletBtn");
      connectWalletBtn.setInteractive();
      connectWalletBtn.on("pointerdown", async () => {
        if (typeof window !== 'undefined' && "solana" in window) {
          const solWindow = window;
          if (solWindow?.solana?.isPhantom) {
            try {
              const response = await solWindow.solana.connect();
              const publicKey = response.publicKey.toString();
              console.log('Connected with Public Key:', publicKey);
              const hashedAddress = CryptoJS.SHA256(publicKey).toString().substring(0, 9);
              this.registry.set("userID", hashedAddress); 
              this.registry.set("walletAddress", publicKey);
              userID.setText("User ID: " + hashedAddress);
              copyIcon.setVisible(true);
              depositButton.setInteractive();
              depositButton.setAlpha(1);
              depositButton.on("pointerdown", () => {
                this.scene.stop("DepositCard");
                this.scene.start("DepositQR");
              });

              socket.emit("join", {
                userID: hashedAddress
              })

            } catch (error) {
              console.error("Error connecting to Phantom wallet:", error);
            }
          } else {
            console.log("Phantom wallet not detected.");
          }
        } else {
          console.log("Solana object not found in window.");
        }
      });
      
      const depositButton = this.add.image(200, 515, "depositButton");
      depositButton.setAlpha(0.5);
      depositButton.setInteractive();
      if(testing) {
        depositButton.setAlpha(1);
        depositButton.on("pointerdown", () => {
          this.scene.stop("DepositCard");
          this.scene.start("DepositQR");
        });
      }

    },
  };
  
  export default DepositCard;
  