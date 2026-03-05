import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

// onComplete 프롭을 추가로 받습니다.
const GameBoard = ({ image, gridSize, onComplete }) => {
  const [pieces, setPieces] = useState([]);
  const boardSize = 500;
  const pieceSize = boardSize / gridSize;

  const snapSound = new Audio('/sounds/snap.mp3');
  const successSound = new Audio('/sounds/success.mp3');

  useEffect(() => {
    const newPieces = [];
    for (let row = 0; row < gridSize; row++) {
      for (let col = 0; col < gridSize; col++) {
        newPieces.push({
          id: `piece-${row}-${col}`,
          correctX: col * pieceSize,
          correctY: row * pieceSize,
          currentX: Math.random() * (boardSize - pieceSize),
          currentY: Math.random() * (boardSize - pieceSize),
          isMatched: false,
        });
      }
    }
    setPieces(newPieces);
  }, [image, gridSize, pieceSize]);

  const handleDragEnd = (id, endX, endY) => {
    setPieces(prev => {
      const updatedPieces = prev.map(p => {
        if (p.id === id) {
          const distance = Math.sqrt(
            Math.pow(endX - p.correctX, 2) + Math.pow(endY - p.correctY, 2)
          );

          if (distance < 20) {
            snapSound.play().catch(e => console.log("오디오 재생 실패:", e));
            return { ...p, currentX: p.correctX, currentY: p.correctY, isMatched: true };
          }
          return { ...p, currentX: endX, currentY: endY };
        }
        return p;
      });

      const allMatched = updatedPieces.every(p => p.isMatched);
      if (allMatched && updatedPieces.length > 0) {
        successSound.volume = 0.5; // 볼륨을 50%로 조절
        successSound.play().catch(e => console.log("오디오 재생 실패:", e));
        // alert 대신 부모 컴포넌트의 함수를 실행합니다.
        if (onComplete) onComplete(); 
      }

      return updatedPieces;
    });
  };

  return (
    <div className="game-board" style={{ width: boardSize, height: boardSize, position: 'relative', background: '#ddd', borderRadius: '8px', margin: '0 auto' }}>
      {pieces.map((piece) => (
        <motion.div
          key={piece.id}
          drag={!piece.isMatched}
          dragMomentum={false}
          onDragEnd={(e, info) => {
            handleDragEnd(piece.id, piece.currentX + info.offset.x, piece.currentY + info.offset.y);
          }}
          animate={{ x: piece.currentX, y: piece.currentY }}
          style={{
            width: pieceSize,
            height: pieceSize,
            position: 'absolute',
            backgroundImage: `url(${image})`,
            backgroundSize: `${boardSize}px ${boardSize}px`,
            backgroundPosition: `-${piece.correctX}px -${piece.correctY}px`,
            border: piece.isMatched ? 'none' : '1px solid rgba(255,255,255,0.2)',
            zIndex: piece.isMatched ? 0 : 5,
            cursor: piece.isMatched ? 'default' : 'grab',
          }}
          whileDrag={{ scale: 1.05, zIndex: 10 }}
        />
      ))}
    </div>
  );
};

export default GameBoard;