async function checkWallet() {
    const wallet = document.getElementById("walletInput").value.trim();
    const resultBox = document.getElementById("result");
  
    if (!wallet) {
      resultBox.innerHTML = "<p>❗ Please enter a wallet address.</p>";
      return;
    }
  
    resultBox.innerHTML = "<p>⏳ Checking wallet activity on Base...</p>";
  
    try {
      // Blockscout API — public & works without key
      const url = `https://base.blockscout.com/api?module=account&action=txlist&address=${wallet}`;
      const response = await fetch(url);
      const data = await response.json();
  
      console.log("API response:", data);
  
      if (data.status === "1" && Array.isArray(data.result) && data.result.length > 0) {
        const txCount = data.result.length;
        const lastTx = new Date(data.result[0].timeStamp * 1000).toLocaleDateString();
  
        resultBox.innerHTML = `
          <p>✅ <b>Wallet found!</b></p>
          <p><b>Total transactions:</b> ${txCount}</p>
          <p><b>Last activity:</b> ${lastTx}</p>
        `;
      } else if (data.status === "0" && data.message === "No transactions found") {
        resultBox.innerHTML = "<p>⚠️ No transactions found for this wallet.</p>";
      } else {
        resultBox.innerHTML = "<p>⚠️ Couldn't fetch wallet data. Try again later.</p>";
      }
  
    } catch (error) {
      console.error("Error:", error);
      resultBox.innerHTML = "<p>❌ Network or API error. Please try again.</p>";
    }
  }
  