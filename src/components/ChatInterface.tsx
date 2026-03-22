'use client';

import { useState } from 'react';
import Header from './Header';
import MessageList from './MessageList';
import ChatInput from './ChatInput';
import SuggestionChips from './SuggestionChips';
import NewMissionModal from './NewMissionModal';
import { useGeminiStream } from '@/hooks/useGeminiStream';
import DecryptedText from '@/components/DecryptedText';
import { useAutoScroll } from '@/hooks/useAutoScroll';
import { useEasterEggs } from '@/hooks/useEasterEggs';

export default function ChatInterface() {
  const { messages, isLoading, error, sendMessage, retryLast, clearConversation } = useGeminiStream();
  const { scrollRef } = useAutoScroll(messages.length, isLoading);
  const { isRocketLaunching } = useEasterEggs();

  const [missionNumber, setMissionNumber] = useState(1);
  const [showModal, setShowModal] = useState(false);
  const [isLaunching, setIsLaunching] = useState(false);

  const handleSendMessage = (content: string) => {
    sendMessage(content);
  };

  const handleNewMissionClick = () => {
    setShowModal(true);
  };

  const handleLaunchNewMission = () => {
    setIsLaunching(true);
    setTimeout(() => {
      clearConversation();
      setMissionNumber((prev) => prev + 1);
      setShowModal(false);
      setIsLaunching(false);
    }, 800);
  };

  return (
    <div className="flex flex-col h-[100dvh] bg-transparent text-[var(--color-text-primary)] overflow-hidden relative z-10">
      <Header 
        missionNumber={missionNumber} 
        isLoading={isLoading} 
        onNewMission={handleNewMissionClick} 
      />

      <div className="flex-1 relative flex flex-col overflow-hidden w-full">
        {messages.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-4 min-h-0 bg-transparent relative z-10 animate-[fadeIn_400ms_ease-out]">
            <div className="max-w-3xl w-full mx-auto flex flex-col items-center mt-[-10vh]">
              <div className="mb-4">
                <DecryptedText text="AntarikshaAI" />
              </div>
              <p className="text-[var(--color-text-secondary)] font-geist mb-10 text-center text-[15px] tracking-wide max-w-lg leading-relaxed">
                Ask anything about ISRO missions, discoveries, and space science
              </p>
              <div className="w-full">
                <SuggestionChips 
                  isVisible={messages.length === 0} 
                  onSelect={handleSendMessage} 
                />
              </div>
            </div>
          </div>
        ) : (
          <MessageList 
            messages={messages} 
            isLoading={isLoading} 
            error={error} 
            scrollRef={scrollRef} 
            onRetry={retryLast} 
          />
        )}
      </div>

      <ChatInput 
        onSendMessage={handleSendMessage} 
        isLoading={isLoading} 
      />

      {showModal && (
        <NewMissionModal 
          onLaunch={handleLaunchNewMission} 
          onCancel={() => setShowModal(false)} 
          isLaunching={isLaunching}
        />
      )}

      {isRocketLaunching && (
        <>
          <div className="fixed bottom-8 left-1/2 -ml-6 text-[2.5rem] animate-[rocketLaunch_2.5s_ease-in_forwards] z-50 pointer-events-none select-none">
            <span role="img" aria-label="rocket">🚀</span>
          </div>
          <div className="fixed bottom-6 right-6 bg-[var(--color-surface-2)] border border-[var(--color-border)] rounded-xl p-3 font-geist-mono text-[12px] text-[var(--color-accent)] animate-[toastSlideIn_0.3s_ease-out_2.7s_forwards,toastFadeOut_0.3s_ease-out_5.7s_forwards] opacity-0 shadow-lg z-50 pointer-events-none">
            T+00:00 — Launch successful.
          </div>
        </>
      )}
    </div>
  );
}
