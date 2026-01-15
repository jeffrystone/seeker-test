import { usePrivy, useWallets } from '@privy-io/react-auth'

function App() {
  const { ready, authenticated, login, logout } = usePrivy()
  const { wallets } = useWallets()

  const handleConnect = () => {
    if (!authenticated) {
      login()
    }
  }

  const handleDisconnect = () => {
    logout()
  }

  if (!ready) {
    return <div>Loading...</div>
  }

  return (
    <div>
      <h1>Seeker MWA Connection</h1>
      {authenticated ? (
        <div>
          <p>Connected</p>
          {wallets.map((wallet) => (
            <div key={wallet.address}>
              <p>Address: {wallet.address}</p>
              <p>Wallet: {wallet.walletClientType}</p>
            </div>
          ))}
          <button onClick={handleDisconnect}>Disconnect</button>
        </div>
      ) : (
        <button onClick={handleConnect}>Connect Wallet</button>
      )}
    </div>
  )
}

export default App
