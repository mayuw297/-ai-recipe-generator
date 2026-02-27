import MathPowerCalculator from './MathPowerCalculator'
import './App.css'

import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

// create a client instance for react-query
const queryClient = new QueryClient()

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <MathPowerCalculator />
    </QueryClientProvider>
  )
}

export default App
