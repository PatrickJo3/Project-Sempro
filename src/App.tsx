import React, { useEffect, useState } from 'react';
import { Layout } from './components/Layout';
import { HomeScreen } from './screens/HomeScreen';
import { GuideScreen } from './screens/GuideScreen';
import { MapScreen } from './screens/MapScreen';
import { Pos1Screen } from './screens/Pos1Screen';
import { Pos2Screen } from './screens/Pos2Screen';
import { Pos3Screen } from './screens/Pos3Screen';
import { Pos4Screen } from './screens/Pos4Screen';
import { Pos5QuizScreen } from './screens/Pos5QuizScreen';
import { RewardScreen } from './screens/RewardScreen';
import { TeacherGuideScreen } from './screens/TeacherGuideScreen';
import {
  countStars,
  DEFAULT_PROGRESS,
  loadProgress,
  saveProgress,
  type AppProgress,
  type PostKey,
} from './store/progress';
import { stopNarration } from './utils/audio';

type ScreenId =
  | 'home'
  | 'guide'
  | 'map'
  | 'pos1'
  | 'pos2'
  | 'pos3'
  | 'pos4'
  | 'pos5'
  | 'reward'
  | 'teacher';

const SCREEN_TITLES: Record<ScreenId, string> = {
  home: 'Jelajah Harmoni',
  guide: 'Petunjuk Penggunaan',
  map: 'Peta Penjelajahan',
  pos1: 'Pos 1: Agama di Indonesia',
  pos2: 'Pos 2: Rumah Ibadah',
  pos3: 'Pos 3: Hari Besar',
  pos4: 'Pos 4: Saling Menghormati',
  pos5: 'Pos 5: Kuis Harmoni',
  reward: 'Penghargaan',
  teacher: 'Panduan Guru',
};

export const App: React.FC = () => {
  const [screen, setScreen] = useState<ScreenId>('home');
  const [previousScreen, setPreviousScreen] = useState<ScreenId>('home');
  const [progress, setProgress] = useState<AppProgress>(() => loadProgress());

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  const navigate = (next: ScreenId) => {
    stopNarration();
    setPreviousScreen(screen);
    setScreen(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleAudio = () => {
    setProgress((prev) => {
      const nextAudio = !prev.audioEnabled;
      if (!nextAudio) stopNarration();
      return { ...prev, audioEnabled: nextAudio };
    });
  };

  const markPostComplete = (postKey: PostKey, quizCorrectCount?: number) => {
    setProgress((prev) => {
      const nextCompleted = { ...prev.completedPosts, [postKey]: true };
      const allDone = Object.values(nextCompleted).every(Boolean);
      return {
        ...prev,
        completedPosts: nextCompleted,
        quizCorrectCount: quizCorrectCount ?? prev.quizCorrectCount,
        badgeUnlocked: prev.badgeUnlocked || allDone,
      };
    });
  };

  const handleResetProgress = () => {
    stopNarration();
    setProgress((prev) => ({
      ...DEFAULT_PROGRESS,
      audioEnabled: prev.audioEnabled,
    }));
  };

  if (screen === 'home') {
    return (
      <HomeScreen
        audioEnabled={progress.audioEnabled}
        onToggleAudio={handleToggleAudio}
        onStart={() => navigate('map')}
        onGuide={() => navigate('guide')}
        onTeacherGuide={() => navigate('teacher')}
      />
    );
  }

  const handleBack = () => {
    if (screen === 'pos1' || screen === 'pos2' || screen === 'pos3' || screen === 'pos4' || screen === 'pos5') {
      navigate('map');
    } else if (screen === 'reward') {
      navigate('map');
    } else if (screen === 'teacher') {
      navigate(previousScreen === 'map' ? 'map' : 'home');
    } else {
      navigate('home');
    }
  };

  const starCount = countStars(progress.completedPosts);

  return (
    <Layout
      title={SCREEN_TITLES[screen]}
      starCount={starCount}
      audioEnabled={progress.audioEnabled}
      onToggleAudio={handleToggleAudio}
      onBack={handleBack}
      onHome={() => navigate('home')}
    >
      {screen === 'guide' && (
        <GuideScreen audioEnabled={progress.audioEnabled} onReady={() => navigate('map')} />
      )}

      {screen === 'map' && (
        <MapScreen
          completedPosts={progress.completedPosts}
          audioEnabled={progress.audioEnabled}
          onSelectPost={(postId) => navigate(postId)}
          onOpenReward={() => navigate('reward')}
          onOpenTeacherGuide={() => navigate('teacher')}
          onResetProgress={handleResetProgress}
        />
      )}

      {screen === 'pos1' && (
        <Pos1Screen
          audioEnabled={progress.audioEnabled}
          onCompletePost={() => markPostComplete('pos1')}
          onBackToMap={() => navigate('map')}
        />
      )}

      {screen === 'pos2' && (
        <Pos2Screen
          audioEnabled={progress.audioEnabled}
          onCompletePost={() => markPostComplete('pos2')}
          onBackToMap={() => navigate('map')}
        />
      )}

      {screen === 'pos3' && (
        <Pos3Screen
          audioEnabled={progress.audioEnabled}
          onCompletePost={() => markPostComplete('pos3')}
          onBackToMap={() => navigate('map')}
        />
      )}

      {screen === 'pos4' && (
        <Pos4Screen
          audioEnabled={progress.audioEnabled}
          onCompletePost={() => markPostComplete('pos4')}
          onBackToMap={() => navigate('map')}
        />
      )}

      {screen === 'pos5' && (
        <Pos5QuizScreen
          audioEnabled={progress.audioEnabled}
          onCompleteQuiz={(correct) => markPostComplete('pos5', correct)}
          onOpenReward={() => navigate('reward')}
        />
      )}

      {screen === 'reward' && (
        <RewardScreen
          completedPosts={progress.completedPosts}
          audioEnabled={progress.audioEnabled}
          onBackToMap={() => navigate('map')}
          onFinish={() => navigate('home')}
        />
      )}

      {screen === 'teacher' && <TeacherGuideScreen />}
    </Layout>
  );
};

export default App;
