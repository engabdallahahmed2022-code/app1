import { useState } from 'react';
import './App.css';
import HomeScreen from './components/HomeScreen';
import AnalysisTypeScreen from './components/AnalysisTypeScreen';
import DataInputScreen from './components/DataInputScreen';
import PromptOutputScreen from './components/PromptOutputScreen';
import { generatePrompt } from './promptEngine';

const SCREENS = {
  HOME: 'home',
  ANALYSIS_TYPE: 'analysis_type',
  DATA_INPUT: 'data_input',
  PROMPT_OUTPUT: 'prompt_output',
};

export default function App() {
  const [screen, setScreen] = useState(SCREENS.HOME);
  const [selectedAnalysisType, setSelectedAnalysisType] = useState(null);
  const [generatedPrompt, setGeneratedPrompt] = useState('');

  const handleStart = () => setScreen(SCREENS.ANALYSIS_TYPE);

  const handleSelectAnalysis = (typeId) => {
    setSelectedAnalysisType(typeId);
    setScreen(SCREENS.DATA_INPUT);
  };

  const handleGenerate = (fields) => {
    const prompt = generatePrompt(selectedAnalysisType, fields);
    setGeneratedPrompt(prompt);
    setScreen(SCREENS.PROMPT_OUTPUT);
  };

  const handleRestart = () => {
    setSelectedAnalysisType(null);
    setGeneratedPrompt('');
    setScreen(SCREENS.HOME);
  };

  return (
    <div className="app-shell" dir="rtl" lang="ar">
      <div className="mobile-frame">
        <div className="mobile-statusbar">
          <span className="statusbar-time">9:41</span>
          <div className="statusbar-icons">
            <span className="statusbar-signal">▪▪▪</span>
            <span className="statusbar-battery">⬛</span>
          </div>
        </div>

        <div className="mobile-content">
          {screen === SCREENS.HOME && (
            <HomeScreen onStart={handleStart} />
          )}
          {screen === SCREENS.ANALYSIS_TYPE && (
            <AnalysisTypeScreen
              onSelect={handleSelectAnalysis}
              onBack={() => setScreen(SCREENS.HOME)}
            />
          )}
          {screen === SCREENS.DATA_INPUT && (
            <DataInputScreen
              analysisTypeId={selectedAnalysisType}
              onGenerate={handleGenerate}
              onBack={() => setScreen(SCREENS.ANALYSIS_TYPE)}
            />
          )}
          {screen === SCREENS.PROMPT_OUTPUT && (
            <PromptOutputScreen
              prompt={generatedPrompt}
              analysisTypeId={selectedAnalysisType}
              onBack={() => setScreen(SCREENS.DATA_INPUT)}
              onRestart={handleRestart}
            />
          )}
        </div>

        <div className="mobile-navbar">
          <div className="navbar-indicator" />
        </div>
      </div>
    </div>
  );
}
