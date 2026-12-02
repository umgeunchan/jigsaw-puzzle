import React, { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';

const SNAP_DISTANCE = 20; // 정답 위치에서 이 거리(px) 안에 놓으면 딱 붙는다

// 화면 폭에 맞춘 퍼즐판 크기 (최대 500px)
const fitBoard = () => Math.min(500, window.innerWidth - 32);

const GameBoard = ({ image, gridSize, onComplete }) => {
  const [pieces, setPieces] = useState([]);
  const [boardSize, setBoardSize] = useState(fitBoard);
  const pieceSize = boardSize / gridSize;

  // 효과음은 한 번만 만들어 재사용
  const sounds = useMemo(() => ({
    snap: new Audio(`${process.env.PUBLIC_URL}/sounds/snap.mp3`),
    success: Object.assign(new Audio(`${process.env.PUBLIC_URL}/sounds/success.mp3`), { volume: 0.5 }),
  }), []);
  const play = (audio) => { audio.currentTime = 0; audio.play().catch(() => {}); };

  // 조각 위치는 판 크기에 대한 비율(0~1)로 저장해서, 창 크기가 바뀌어도 그대로 유지된다
  useEffect(() => {
    const newPieces = [];
    for (let row = 0; row < gridSize; row++) {
      for (let col = 0; col < gridSize; col++) {
        newPieces.push({
          id: `piece-${row}-${col}`,
          row,
          col,
          x: Math.random() * (1 - 1 / gridSize),
          y: Math.random() * (1 - 1 / gridSize),
          isMatched: false,
        });
      }
    }
    setPieces(newPieces);
  }, [image, gridSize]);

  useEffect(() => {
    const onResize = () => setBoardSize(fitBoard());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // 완성 판정은 상태가 바뀐 뒤 한 번만 (상태 갱신 함수 안에서 하면 개발 모드에서 두 번 실행된다)
  const solved = pieces.length > 0 && pieces.every((p) => p.isMatched);
  useEffect(() => {
    if (solved) {
      play(sounds.success);
      onComplete?.();
    }
  }, [solved]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleDragEnd = (piece, endX, endY) => {
    const correctX = piece.col * pieceSize, correctY = piece.row * pieceSize;
    const matched = Math.hypot(endX - correctX, endY - correctY) < SNAP_DISTANCE;
    if (matched) play(sounds.snap);
    setPieces((prev) => prev.map((p) => p.id !== piece.id ? p : matched
      ? { ...p, x: p.col / gridSize, y: p.row / gridSize, isMatched: true }
      : { ...p, x: endX / boardSize, y: endY / boardSize }));
  };

  return (
    <div className="game-board" style={{ width: boardSize, height: boardSize, position: 'relative', background: '#ddd', borderRadius: '8px', margin: '0 auto', touchAction: 'none' }}>
      {pieces.map((piece) => {
        const x = piece.x * boardSize, y = piece.y * boardSize;
        return (
          <motion.div
            key={piece.id}
            drag={!piece.isMatched}
            dragMomentum={false}
            onDragEnd={(e, info) => handleDragEnd(piece, x + info.offset.x, y + info.offset.y)}
            animate={{ x, y }}
            style={{
              width: pieceSize,
              height: pieceSize,
              position: 'absolute',
              backgroundImage: `url(${image})`,
              backgroundSize: `${boardSize}px ${boardSize}px`,
              backgroundPosition: `-${piece.col * pieceSize}px -${piece.row * pieceSize}px`,
              border: piece.isMatched ? 'none' : '1px solid rgba(255,255,255,0.2)',
              zIndex: piece.isMatched ? 0 : 5,
              cursor: piece.isMatched ? 'default' : 'grab',
            }}
            whileDrag={{ scale: 1.05, zIndex: 10 }}
          />
        );
      })}
    </div>
  );
};

export default GameBoard;
