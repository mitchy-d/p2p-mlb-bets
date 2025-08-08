import React, { useState } from 'react';

export default function ConnectWallet() {
  const [account, setAccount] = useState(null);

  async function connect() {
    if (!window.ethereum) {
      alert('Please install MetaMask to connect wallet.');
      return;
    }
    try {
      const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
      setAccount(accounts[0]);
    } catch (err) {
      console.error(err);
    }
  }

  if (account) {
    return <div>Connected: {account.slice(0, 6)}...{account.slice(-4)}</div>;
  }

  return (
    <button
      className="px-3 py-1 bg-blue-600 text-white rounded"
      onClick={connect}
    >
      Connect Wallet
    </button>
  );
}
