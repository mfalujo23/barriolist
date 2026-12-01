import type { Metadata } from 'next';
import VoiceSimulator from './simulator-client';

export const metadata: Metadata = {
  title: 'Voice help demo | BarrioList',
  description: 'Try sample requests and see how the voice help demo responds.',
};

export default function VoiceSimulatorPage() {
  return <VoiceSimulator />;
}
