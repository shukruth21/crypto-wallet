import { useState } from 'react'
import './App.css'
import { generateMnemonic } from "bip39";
import { EthWallet } from './ethwallet';
import { SolanaWallet } from './solwallet';

function App() {
  const [mnemonic, setMnemonic] = useState("");

  return (
    <div className="container">
      <h1>Crypto Wallet Generator</h1>
      
      <div className="mnemonic-section">
        <button onClick={function() {
          const mn = generateMnemonic(); // Remove await
          setMnemonic(mn)
        }}>
          Create Seed Phrase
        </button>
        
        {mnemonic && (
          <div className="mnemonic-display">
            <h3>Your Seed Phrase (Save this securely!):</h3>
            <textarea 
              value={mnemonic} 
              readOnly
              rows={3}
              style={{width: '100%', padding: '10px'}}
            />
          </div>
        )}
      </div>

      {mnemonic && (
        <div className="wallets-section">
          <div className="wallet-container">
            <h2>Solana Wallets</h2>
            <SolanaWallet mnemonic={mnemonic} />
          </div>

          <div className="wallet-container">
            <h2>Ethereum Wallets</h2>
            <EthWallet mnemonic={mnemonic} />
          </div>
        </div>
      )}
    </div>
  )
}


export default App
