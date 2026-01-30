import { useEffect } from 'react';
import { useExperiment } from '@/context/ExperimentContext';
import type { ExperimentStage } from '@/context/ExperimentContext';

interface TransitionScreenProps {
  text: string;
  nextStage: ExperimentStage;
  duration?: number;
}

export function TransitionScreen({ 
  text, 
  nextStage, 
  duration = 3000 
}: TransitionScreenProps) {
  const { setStage } = useExperiment();

  useEffect(() => {
    const timer = setTimeout(() => {
      setStage(nextStage);
    }, duration);

    return () => clearTimeout(timer);
  }, [setStage, nextStage, duration]);

  return (
    <div className="fixed inset-0 bg-[#0f172a] flex items-center justify-center z-50 animate-in fade-in duration-500">
      <div className="text-center px-8">
        <div className="mb-8">
          <div className="w-16 h-16 border-4 border-[#cca43b] border-t-transparent rounded-full animate-spin mx-auto" />
        </div>
        <h2 className="text-2xl md:text-3xl font-light text-white tracking-wide animate-in fade-in slide-in-from-bottom-4 duration-700">
          {text}
        </h2>
        <p className="mt-4 text-slate-400 text-sm">Grand Horizon Hotel</p>
      </div>
    </div>
  );
}
