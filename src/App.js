import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';

// ==========================================
// ★ 아기의 진짜 성별 세팅 ('BOY' 또는 'GIRL')
// ==========================================
const FINAL_GENDER = 'BOY'; 
// 태명 혹은 아기이름
const BABY_NAME = '아기이름';

function App() {
  const [phase, setPhase] = useState('ready'); 
  const [count, setCount] = useState(5); 

  const handleReveal = () => {
    if (phase !== 'ready') return;
    
    setPhase('counting');
    let currentCount = 5;
    setCount(currentCount);

    const timer = setInterval(() => {
      currentCount -= 1;
      
      if (currentCount > 0) {
        setCount(currentCount);
      } else {
        clearInterval(timer);
        setPhase('revealed');
        triggerConfetti();
        playSound(); 
      }
    }, 1000);
  };

  const playSound = () => {
    const audio = new Audio('/firework.mp3');
    // ★ 반복 재생(loop) 코드 삭제 완료 (1회만 재생됨)
    audio.play().catch(e => console.log('오디오 재생 실패:', e));
  };

  const triggerConfetti = () => {
    const duration = 5 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 45, spread: 360, ticks: 100, zIndex: 9999 };

    function randomInRange(min, max) {
      return Math.random() * (max - min) + min;
    }

    const interval = setInterval(function() {
      const timeLeft = animationEnd - Date.now();
      if (timeLeft <= 0) return clearInterval(interval);

      const particleCount = 120 * (timeLeft / duration);
      const colors = FINAL_GENDER === 'BOY' 
        ? ['#3b82f6', '#60a5fa', '#93c5fd', '#ffffff'] 
        : ['#ec4899', '#f472b6', '#fbcfe8', '#ffffff', '#ffd700']; 

      confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }, colors }));
      confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }, colors }));
      confetti(Object.assign({}, defaults, { particleCount, origin: { x: 0.5, y: randomInRange(0.4, 0.6) }, colors })); 
    }, 150);
  };

  return (
    <>
      <style>{`
        /* 둥글둥글한 귀여운 폰트(배달의민족 주아체) */
        @import url('https://fonts.googleapis.com/css2?family=Jua&display=swap');

        body, html, #root {
          margin: 0; padding: 0; width: 100%; height: 100%;
          overflow: hidden; font-family: -apple-system, BlinkMacSystemFont, sans-serif;
        }
        
        .bg-layer {
          position: absolute; top: 0; left: 0; width: 100%; height: 100vh;
          display: flex; z-index: 1;
        }

        .side {
          height: 100%;
          background-position: center 50%; 
          background-size: auto 85%; 
          background-repeat: no-repeat;
          transition: width 0.8s cubic-bezier(0.25, 1, 0.5, 1), background-size 0.8s cubic-bezier(0.25, 1, 0.5, 1);
          background-blend-mode: multiply; 
        }

        .boy-side {
          background-color: #e0f2fe;
          background-image: url('/boy.png');
          width: 50%;
          animation: ${phase === 'ready' ? 'slideSplit 3s ease-in-out infinite alternate' : 'none'};
        }

        .girl-side {
          background-color: #ffe4e6;
          background-image: url('/girl.png');
          flex: 1; 
        }

        @keyframes slideSplit {
          0% { width: 40%; }
          100% { width: 60%; }
        }

        .boy-side.revealed-BOY { width: 100% !important; background-color: #1e40af; background-blend-mode: normal; background-size: auto 95% !important; }
        .girl-side.revealed-BOY { width: 0 !important; opacity: 0; }

        .boy-side.revealed-GIRL { width: 0 !important; opacity: 0; }
        .girl-side.revealed-GIRL { flex: none; width: 100% !important; background-color: #9d174d; background-blend-mode: normal; background-size: auto 95% !important; }

        .ui-layer {
          position: absolute; top: 0; left: 0; width: 100%; height: 100vh;
          display: flex; justify-content: center; align-items: center;
          z-index: 10;
          pointer-events: none; 
        }

        /* ★ 타이틀 텍스트 위치 상향 (top: 3%) */
        .top-title {
          position: absolute;
          top: 3%; 
          width: 100%;
          text-align: center;
          font-family: 'Jua', sans-serif; 
          font-size: 80px; 
          font-weight: 400; 
          color: #333333; 
          text-shadow: 0px 4px 15px rgba(255, 255, 255, 0.9), 0px 0px 10px rgba(255, 255, 255, 0.8);
          z-index: 20;
          pointer-events: none;
        }

        .text-boy {
          color: #2563eb;
        }

        .text-girl {
          color: #db2777;
        }

        /* ★ 모바일 환경 타이틀 텍스트 위치 상향 (top: 4%) */
        @media (max-width: 600px) {
          .top-title {
            font-size: 55px; 
            top: 4%; 
          }
        }

        .reveal-btn {
          pointer-events: auto; 
          width: 250px; height: 250px; border-radius: 50%; border: 7px solid #fff;
          background: #ffffff; color: #333333; 
          font-size: 85px; 
          font-weight: 900;
          cursor: pointer; box-shadow: 0 10px 40px rgba(0,0,0,0.2);
          display: flex; justify-content: center; align-items: center;
          user-select: none; -webkit-tap-highlight-color: transparent;
          transition: transform 0.2s, background-color 0.3s, font-size 0.3s;
        }

        .reveal-btn:active { transform: scale(0.92); }

        .counting {
          background: #fff8f8;
          color: #000000;
          font-size: 130px !important; 
          animation: heartBeat 1s infinite cubic-bezier(0.215, 0.61, 0.355, 1);
        }

        @keyframes heartBeat {
          0% { transform: scale(1); }
          50% { transform: scale(1.12); box-shadow: 0 15px 40px rgba(225, 29, 72, 0.3); }
          100% { transform: scale(1); }
        }

        .result-text {
          color: #ffffff; font-size: 5rem; font-weight: 900;
          text-shadow: 0 4px 20px rgba(0,0,0,0.3);
          animation: popUp 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          text-align: center;
          line-height: 1.2;
        }
        @keyframes popUp {
          0% { transform: scale(0.5); opacity: 0; }
          100% { transform: scale(1); opacity: 1; }
        }
      `}</style>

      {phase !== 'revealed' && (
        <h2 className="top-title">
          우리 {BABY_NAME}는 <span className="text-boy">남자?</span> <span className="text-girl">여자?</span>
        </h2>
      )}

      <div className="bg-layer">
        <div className={`side boy-side ${phase === 'revealed' ? `revealed-${FINAL_GENDER}` : ''}`}></div>
        <div className={`side girl-side ${phase === 'revealed' ? `revealed-${FINAL_GENDER}` : ''}`}></div>
      </div>

      <div className="ui-layer">
        {phase !== 'revealed' ? (
          <button 
            className={`reveal-btn ${phase === 'counting' ? 'counting' : ''}`}
            onClick={handleReveal}
            disabled={phase === 'counting'}
          >
            {phase === 'ready' ? '시작' : count}
          </button>
        ) : (
          <h1 className="result-text">
            {FINAL_GENDER === 'BOY' ? 'IT\'S A BOY! 💙' : 'IT\'S A GIRL! 💖'}
          </h1>
        )}
      </div>
    </>
  );
}

export default App;