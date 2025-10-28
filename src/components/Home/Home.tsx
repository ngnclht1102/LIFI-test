import { LiFiWidget, WidgetConfig } from '@lifi/widget'
import { QueryClient } from '@tanstack/react-query'
import { useDisconnect } from 'wagmi'

import {
  useConnectWallet,
  useLogin,
  useLogout,
  usePrivy
} from '@privy-io/react-auth'

export const queryClient = new QueryClient()

// @ts-ignore
const widgetConfig: WidgetConfig = {
  theme: {
    container: {
      border: '1px solid rgb(234, 234, 234)',
      borderRadius: '16px'
    }
  }
}

const Home = () => {
  const { ready, authenticated } = usePrivy()
  const { login } = useLogin()
  const { logout } = useLogout()
  const disableLogin = !ready || (ready && authenticated)

  const { connectWallet } = useConnectWallet({
    onSuccess: ({ wallet }) => {
      console.log(wallet)
    },
    onError: (error) => {
      console.log(error)
    }
  })
  //   const { disconnectWallet } = disconnectWallet()

  const { disconnect } = useDisconnect()
  return (
    <div>
      {authenticated ? (
        <button onClick={logout}>Log out</button>
      ) : (
        <button disabled={disableLogin} onClick={login}>
          Log in
        </button>
      )}
      <br />
      <br />
      <br />
      <button onClick={() => connectWallet()}>Connect</button>
      <br />

      <button onClick={() => disconnect()}>Disconnect</button>

      <LiFiWidget integrator="Cerebro" config={widgetConfig} />
    </div>
  )
}

export default Home
