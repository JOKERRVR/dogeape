import { Toaster } from '@/components/ui/sonner';
import { WalletProvider } from '@/hooks/useWallet';
import { Navigation } from '@/sections/Navigation';
import { Hero } from '@/sections/Hero';
import { PresaleStages } from '@/sections/PresaleStages';
import { Tokenomics } from '@/sections/Tokenomics';
import { Roadmap } from '@/sections/Roadmap';
import { Launchpad } from '@/sections/Launchpad';
import { BuyToken } from '@/sections/BuyToken';
import { Community } from '@/sections/Community';
import { Footer } from '@/sections/Footer';

function AppContent() {
  return (
    <div className="min-h-screen bg-crypto-dark">
      <Navigation />
      
      <main>
        <Hero />
        <PresaleStages />
        <Tokenomics />
        <Roadmap />
        <Launchpad />
        <BuyToken />
        <Community />
      </main>

      <Footer />

      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: '#111111',
            border: '1px solid rgba(255,255,255,0.1)',
            color: '#fff',
          },
        }}
      />
    </div>
  );
}

function App() {
  return (
    <WalletProvider>
      <AppContent />
    </WalletProvider>
  );
}

export default App;
