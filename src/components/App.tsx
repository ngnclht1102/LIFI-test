import { LiFiWidget, WidgetConfig } from '@lifi/widget'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { WalletProvider } from 'provider/PrivyProvider'
import Home from './Home/Home'

export const queryClient = new QueryClient()

const WidgetPage = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <WalletProvider>
        <Home />
      </WalletProvider>
    </QueryClientProvider>
  )
}

export default WidgetPage
