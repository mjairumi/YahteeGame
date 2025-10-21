import React, { useState, useEffect } from 'react';
import axios from 'axios';

const LeaderBoard = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const apiUrl = 'http://127.0.0.1:8000/leaderboard';

    axios.get(apiUrl)
      .then((response) => {
        const users = response.data;
        setUsers(users);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error fetching leaderboard:', err);
        setError('Failed to load leaderboard. Please make sure the backend server is running.');
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="text-center" style={{ padding: '20px' }}>
        <div className="spinner-border" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p>Loading leaderboard...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="alert alert-danger" role="alert">
        {error}
      </div>
    );
  }

  if (users.length === 0) {
    return (
      <div className="alert alert-info" role="alert">
        No scores yet. Be the first to play!
      </div>
    );
  }

  return (
    <div>
      <h2>Leaderboard</h2>
      <table className="table table-striped table-hover">
        <thead>
          <tr>
            <th>Rank</th>
            <th>Username</th>
            <th>Score</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user, index) => (
            <tr key={index}>
              <td>{user.gen_rank}</td>
              <td>{user.username}</td>
              <td>{user.score}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default LeaderBoard;