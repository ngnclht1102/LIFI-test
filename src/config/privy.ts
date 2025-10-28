import type { PrivyClientConfig } from '@privy-io/react-auth'

import { toSolanaWalletConnectors } from '@privy-io/react-auth/solana'

const solanaConnectors = toSolanaWalletConnectors()

export const privyConfig: PrivyClientConfig = {
  embeddedWallets: {
    createOnLogin: 'users-without-wallets',
    requireUserPasswordOnCreate: true,
    showWalletUIs: true
  },
  loginMethods: ['wallet', 'google', 'twitter', 'passkey', 'email'],
  appearance: {
    walletChainType: 'ethereum-and-solana',
    showWalletLoginFirst: true,
    logo: 'https://avatars.githubusercontent.com/u/85288935' // your company logo here
  },
  externalWallets: {
    solana: {
      connectors: solanaConnectors
    }
  },
  solanaClusters: [
    {
      name: 'mainnet-beta',
      // replace this with your rpc url
      rpcUrl: 'https://chaotic-restless-putty.solana-mainnet.quiknode.pro/'
    }
  ]
}

export const PRIVY_APP_ID: string = 'cmew92s9200ijjo0cxdywcfzy'

export const PRIVY_CLIENT_ID: string =
  'client-WY6PsLesV2BQs7x2pQAVnx9HffUkajhS81jSoJNrTYLNZ'
