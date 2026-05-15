import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import PasswordGate from './components/PasswordGate';
import Landing from './components/Landing';
import VietnameseGreeting from './components/VietnameseGreeting';
import AdmireCards from './components/AdmireCards';
import ProposalSection from './components/ProposalSection';
import FinalSuccess from './components/FinalSuccess';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [step, setStep] = useState(0); 
  // 0: Password, 1: Landing, 2: Greeting, 3: Admire, 4: Proposal, 5: Success

  const handleAuthSuccess = () => {
    setIsAuthenticated(true);
    setStep(1);
  };

  const nextStep = () => {
    setStep((prev) => prev + 1);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center overflow-x-hidden p-4 relative">
      <AnimatePresence mode="wait">
        {step === 0 && <PasswordGate key="password" onSuccess={handleAuthSuccess} />}
        {step === 1 && <Landing key="landing" onNext={nextStep} />}
        {step === 2 && <VietnameseGreeting key="greeting" onNext={nextStep} />}
        {step === 3 && <AdmireCards key="admire" onNext={nextStep} />}
        {step === 4 && <ProposalSection key="proposal" onAccept={nextStep} />}
        {step === 5 && <FinalSuccess key="success" />}
      </AnimatePresence>
    </div>
  );
}

export default App;
