import React, { useState } from "react";
import axios from "axios";
import LeaderBoard from "./LeaderBoard";
import YahtzeeGame from "./YahtzeeGame";

const LandingPage = () => {
  const [currentView, setCurrentView] = useState("landing"); // landing, game, leaderboard
  const [username, setUsername] = useState("");
  const [inputUsername, setInputUsername] = useState("");
  const [showUsernameInput, setShowUsernameInput] = useState(false);

  const handlePlayClick = () => {
    setShowUsernameInput(true);
  };

  const handleStartGame = () => {
    if (inputUsername.trim()) {
      setUsername(inputUsername.trim());
      setCurrentView("game");
      setShowUsernameInput(false);
    } else {
      alert("Please enter a username to play!");
    }
  };

  const handleShowLeaderboard = () => {
    setCurrentView("leaderboard");
  };

  const handleBackToLanding = () => {
    setCurrentView("landing");
    setShowUsernameInput(false);
  };

  const handleGameComplete = async (finalScore) => {
    try {
      await axios.post("http://127.0.0.1:8000/saveUser", {
        username: username,
        score: finalScore,
      });
      alert(`Game Complete! ${username}, your final score is ${finalScore}!`);
      setCurrentView("leaderboard");
    } catch (error) {
      console.error("Error saving score:", error);
      alert(`Game Complete! Your final score is ${finalScore}, but there was an error saving to the leaderboard.`);
    }
  };

  const handleNewGame = () => {
    setInputUsername("");
    setUsername("");
    setShowUsernameInput(true);
    setCurrentView("landing");
  };

  return (
    <>
      <div className="landing-page">
        <h1>Yahtzee</h1>
        {username && currentView === "game" && (
          <p style={{ fontSize: "18px", marginTop: "10px" }}>
            Player: <strong>{username}</strong>
          </p>
        )}
      </div>

      {currentView === "landing" && (
        <div className="row row-block">
          <div className="col-xs-2 col-md-2"></div>
          <div className="col-xs-4 col-md-4">
            {!showUsernameInput ? (
              <button className="btn btn-secondary" onClick={handlePlayClick}>
                Play Yahtzee
              </button>
            ) : (
              <div>
                <input
                  type="text"
                  className="form-control mb-2"
                  placeholder="Enter your username"
                  value={inputUsername}
                  onChange={(e) => setInputUsername(e.target.value)}
                  onKeyPress={(e) => {
                    if (e.key === "Enter") handleStartGame();
                  }}
                />
                <button className="btn btn-primary" onClick={handleStartGame}>
                  Start Game
                </button>
                <button
                  className="btn btn-secondary ms-2"
                  onClick={() => setShowUsernameInput(false)}
                >
                  Cancel
                </button>
              </div>
            )}
          </div>

          <div className="col-xs-4 col-md-4">
            <button className="btn btn-secondary" onClick={handleShowLeaderboard}>
              Leaderboard
            </button>
          </div>
          <div className="col-xs-2 col-md-2"></div>
        </div>
      )}

      <section>
        <div className="container">
          {currentView === "leaderboard" && (
            <>
              <div className="row row-block">
                <div className="col-12">
                  <button className="btn btn-primary mb-3" onClick={handleBackToLanding}>
                    Back to Home
                  </button>
                  <button className="btn btn-success mb-3 ms-2" onClick={handleNewGame}>
                    Play Again
                  </button>
                </div>
              </div>
              <div className="row row-block">
                <LeaderBoard />
              </div>
            </>
          )}

          {currentView === "game" && (
            <>
              <div className="row row-block">
                <div className="col-12">
                  <button className="btn btn-secondary mb-3" onClick={handleBackToLanding}>
                    Quit Game
                  </button>
                </div>
              </div>
              <div className="row row-block">
                <YahtzeeGame username={username} onGameComplete={handleGameComplete} />
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
};

export default LandingPage;
