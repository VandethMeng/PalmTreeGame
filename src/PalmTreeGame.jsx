import React, { useState, useEffect, useRef } from "react";
import "./PalmTreeGame.css";

const wordsWithClues = [
  { word: "APPLE", clue: "A red or green fruit that keeps doctors away 🍎" },
  { word: "BANANA", clue: "A yellow fruit that monkeys love 🍌" },
  { word: "MANGO", clue: "A sweet tropical fruit 🥭" },
  { word: "ORANGE", clue: "A citrus fruit and also a color 🍊" },
  { word: "PAPAYA", clue: "A tropical fruit with orange flesh 🧡" },
  { word: "CHERRY", clue: "A small red fruit with a pit 🍒" },
  { word: "GRAPE", clue: "A small round fruit that grows in bunches 🍇" },
];

const TIME_LIMIT = 35;

const PalmTreeGame = () => {
  const [wordObj, setWordObj] = useState({ word: "", clue: "" });
  const [guess, setGuess] = useState("");
  const [timeLeft, setTimeLeft] = useState(TIME_LIMIT);
  const [gameOver, setGameOver] = useState(false);
  const [message, setMessage] = useState("");
  const [falling, setFalling] = useState(false);
  const [climbPosition, setClimbPosition] = useState(0);

  const treeRef = useRef(null);

  useEffect(() => resetGame(), []);

  useEffect(() => {
    if (!gameOver && timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && !gameOver) {
      handleFail();
    }
  }, [timeLeft, gameOver]);

  const resetGame = () => {
    const randomWord = wordsWithClues[Math.floor(Math.random() * wordsWithClues.length)];
    setWordObj(randomWord);
    setGuess("");
    setTimeLeft(TIME_LIMIT);
    setGameOver(false);
    setMessage("");
    setFalling(false);
    setClimbPosition(0);
  };

  const handleInputChange = (e) => {
    const value = e.target.value.toUpperCase();
    setGuess(value);

    // Update climb position proportional to correct letters
    let correctLetters = 0;
    for (let i = 0; i < value.length; i++) {
      if (value[i] === wordObj.word[i]) correctLetters++;
    }
    setClimbPosition(correctLetters);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (gameOver) return;

    if (guess === wordObj.word) {
      setGameOver(true);
      setClimbPosition(wordObj.word.length);
      setMessage(`🎉 You won! The word was "${wordObj.word}" 🐒🍈`);
    } else {
      handleFail();
    }
  };

  const handleFail = () => {
    setGameOver(true);
    setFalling(true);
    setMessage(`💀 You lost! The word was "${wordObj.word}" 🐒💨`);
  };

  // Tree and monkey positioning
  const trunkCount = 8;
  const trunkHeight = 50; // px
  const fruitHeight = 50;  // px
  const baseY = trunkHeight * trunkCount;
  const climbHeight = trunkHeight * trunkCount - fruitHeight;

  const monkeyTranslateY = falling
    ? baseY + 30
    : baseY - (climbPosition / wordObj.word.length) * climbHeight;

  return (
    <div className="game-container">
      <h1 className="title">🐒 Palm Tree Word Game 🌴</h1>

      <div className="input-section">
        <p className="clue">💡 Clue: {wordObj.clue}</p>
        <p className="timer">⏳ {timeLeft}s left</p>

        {!gameOver && (
          <form onSubmit={handleSubmit} className="guess-form">
            <input
              type="text"
              value={guess}
              onChange={handleInputChange}
              placeholder="Type your word here"
              className="guess-input"
              autoFocus
            />
            <button type="submit" className="guess-button">Guess</button>
          </form>
        )}
      </div>

      <div className="tree-container" ref={treeRef}>
        <div className="tree">
          <div className="leaves-layer top-leaves">🌴🌴🌴</div>
          <div className="fruit">🍈</div>
          {Array.from({ length: trunkCount }, (_, i) => (
            <div key={i} className={`trunk ${i % 2 === 0 ? "trunk-tilt-left" : "trunk-tilt-right"}`}>🌴</div>
          ))}
        </div>

        <div
          className="monkey"
          style={{ transform: `translate(-50%, ${monkeyTranslateY}px)` }}
        >
          {falling ? "💥" : "🐒"}
        </div>
      </div>

      {gameOver && (
        <div className="game-over flash">
          <h3>{message}</h3>
          <button onClick={resetGame} className="play-again">🔁 Play Again</button>
        </div>
      )}
    </div>
  );
};

export default PalmTreeGame;
