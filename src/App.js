import React, { useState } from 'react';
import { Upload, Play, Settings, RotateCcw } from 'lucide-react';
import './App.css';
import GameBoard from './components/GameBoard';

function App() {
  const [image, setImage] = useState(null);
  const [gridSize, setGridSize] = useState(3);
  const [gameStarted, setGameStarted] = useState(false);
  const [isGameOver, setIsGameOver] = useState(false); //

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(URL.createObjectURL(file));
      setIsGameOver(false);
    }
  };

  const handleStartGame = () => {
    setIsGameOver(false);
    setGameStarted(true);
  };

  const handleRestart = () => {
    setGameStarted(false);
    setIsGameOver(false);
  };

  return (
    <div className="app-container">
      <h1>직소 퍼즐</h1>
      
      {!gameStarted ? (
        <div className="setup-screen">
          <div className="upload-section">
            {image ? (
              <img src={image} alt="Preview" className="preview-img" />
            ) : (
              <div className="placeholder">이미지를 선택해주세요</div>
            )}
            <input 
              type="file" 
              onChange={handleImageUpload} 
              accept="image/*" 
              id="file-upload" 
              style={{ display: 'none' }} 
            />
            <label htmlFor="file-upload" className="btn">
              <Upload size={18} /> 이미지 업로드
            </label>
          </div>

          <div className="settings-section">
            <p><Settings size={18} /> 난이도 설정: {gridSize} x {gridSize}</p>
            <input 
              type="range" min="2" max="6" 
              value={gridSize} 
              onChange={(e) => setGridSize(parseInt(e.target.value))} 
            />
          </div>

          <button 
            className="start-btn" 
            disabled={!image} 
            onClick={handleStartGame}
          >
            <Play size={18} /> 게임 시작!
          </button>
        </div>
      ) : (
        <div className="game-screen">
          <div className="game-header">
            <button onClick={handleRestart} className="btn-secondary">뒤로가기</button>
            <span>난이도: {gridSize}x{gridSize}</span>
          </div>
          
          {/* GameBoard에 onComplete 콜백 전달 */}
          <GameBoard 
            image={image} 
            gridSize={gridSize} 
            onComplete={() => setIsGameOver(true)} 
          />

          {/* 퍼즐판 아래에 표시되는 성공 메시지 */}
          {isGameOver && (
            <div className="success-message-container">
              <div className="success-content">
                <h2>🎉 축하합니다!</h2>
                <p>모든 조각을 완벽하게 맞췄어요!</p>
                <button onClick={handleRestart} className="restart-btn">
                  <RotateCcw size={18} /> 다시 도전하기
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default App;