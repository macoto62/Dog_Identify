import { useEffect, useState } from 'react';
import { useQuizStore } from './stores/useQuizStore';
import { QuizCard } from './components/QuizCard';
import { DogDetailView } from './components/DogDetailView';
import { DiscoveryPage } from './pages/DiscoveryPage';
import { BookOpen } from 'lucide-react';
import { useProgressStore } from './stores/useProgressStore';

type Screen = 'game' | 'collection' | 'detail';

function App() {
  const { fetchQuestion } = useQuizStore();
  const { unlockedBreeds } = useProgressStore();
  const [currentScreen, setCurrentScreen] = useState<Screen>('game');
  const [selectedDetailId, setSelectedDetailId] = useState<string | null>(null);

  useEffect(() => {
    fetchQuestion();
  }, [fetchQuestion]);

  const handleOpenDetail = (id: string) => {
    setSelectedDetailId(id);
    setCurrentScreen('detail');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex flex-col items-center justify-center p-4">
      
      {/* Header */}
      {currentScreen === 'game' && (
        <header className="mb-8 text-center text-white w-full max-w-md flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight drop-shadow-md text-left">
                Paw Identify
              </h1>
              <p className="text-indigo-100 text-sm opacity-90 text-left">
                Learn to speak dog.
              </p>
            </div>
            
            <button 
                onClick={() => setCurrentScreen('collection')}
                className="flex flex-col items-center gap-1 group bg-white/10 p-2 rounded-xl hover:bg-white/20 transition-colors"
                title="My Collection"
            >
                <div className="relative">
                    <BookOpen className="text-white group-hover:scale-110 transition-transform" />
                    {unlockedBreeds.length > 0 && (
                        <span className="absolute -top-1 -right-1 flex h-3 w-3">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-yellow-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-3 w-3 bg-yellow-500"></span>
                        </span>
                    )}
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider">Book</span>
            </button>
        </header>
      )}

      {/* Main Game Container */}
      <main className="w-full flex justify-center">
        {currentScreen === 'game' && <QuizCard onOpenDetail={handleOpenDetail} />}
        
        {currentScreen === 'collection' && (
            <div className="w-full">
                <DiscoveryPage 
                    onOpenDetail={handleOpenDetail} 
                    onBack={() => setCurrentScreen('game')} 
                />
            </div>
        )}

        {currentScreen === 'detail' && selectedDetailId && (
            <div className="w-full relative z-20">
                <DogDetailView 
                    breed_id={selectedDetailId} 
                    onBack={() => setCurrentScreen('collection')} 
                />
            </div>
        )}
      </main>

      {/* Footer */}
      {currentScreen === 'game' && (
        <footer className="mt-8 text-white/50 text-sm">
          <p>© 2026 SpecKit Demo</p>
        </footer>
      )}
    </div>
  );
}

export default App;
