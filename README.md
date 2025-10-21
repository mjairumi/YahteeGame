# Yahtzee Game

A full-stack Yahtzee game implementation with React frontend and FastAPI backend, featuring user authentication, score tracking, and a persistent leaderboard.

## Features

- **Complete Yahtzee Gameplay**: All 13 scoring categories implemented (Ones through Sixes, Three/Four of a Kind, Full House, Small/Large Straight, Yahtzee, and Chance)
- **Dice Rolling Mechanics**: Roll up to 3 times per turn with dice freezing capability
- **User Authentication**: Username-based player identification
- **Score Persistence**: Automatic score saving to MySQL database upon game completion
- **Leaderboard**: View top scores from all players
- **Responsive UI**: Built with React and Bootstrap 5
- **Game Controls**: Reset game mid-play, quit anytime, or play again from leaderboard

## Tech Stack

### Frontend
- React 18.2.0
- Axios 1.5.1
- Bootstrap 5.1.3
- React Testing Library & Jest

### Backend
- FastAPI (Python)
- MySQL Database
- Uvicorn (ASGI server)
- python-dotenv for environment management

## Prerequisites

- Node.js (v14 or higher)
- Python 3.8+
- MySQL Server

## Installation

### 1. Clone the Repository

```bash
git clone <repository-url>
cd YahteeGame
```

### 2. Backend Setup

```bash
cd backend

# Install Python dependencies
pip install -r requirements.txt

# Create .env file from example
cp .env.example .env

# Edit .env with your MySQL credentials
# DB_HOST=127.0.0.1
# DB_USER=your_database_user
# DB_PASSWORD=your_database_password
# DB_NAME=yahtzee
```

### 3. Database Setup

Create a MySQL database and table:

```sql
CREATE DATABASE yahtzee;

USE yahtzee;

CREATE TABLE user_info (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(255) NOT NULL,
    score INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 4. Frontend Setup

```bash
cd ../frontend

# Install dependencies
npm install
```

## Running the Application

### Start the Backend Server

```bash
cd backend
uvicorn main:app --reload
```

The backend API will be available at `http://127.0.0.1:8000`

### Start the Frontend Development Server

```bash
cd frontend
npm start
```

The frontend will be available at `http://localhost:3000`

## How to Play

1. **Start Game**: Click "Play Yahtzee" and enter your username
2. **Roll Dice**: Click "Roll Dice" to roll all unfrozen dice (max 3 rolls per turn)
3. **Freeze Dice**: Click on individual dice to freeze/unfreeze them (frozen dice turn red)
4. **Score**: After rolling, click a scoring category to lock in your score for that category
5. **Complete Game**: Fill all 13 categories to finish the game
6. **View Leaderboard**: Your final score is automatically saved and you're redirected to the leaderboard

## Game Rules

### Upper Section
- **Ones through Sixes**: Sum of all dice showing that number

### Lower Section
- **Three of a Kind**: At least 3 dice the same; score = sum of all dice
- **Four of a Kind**: At least 4 dice the same; score = sum of all dice
- **Full House**: 3 of one number and 2 of another; score = 25 points
- **Small Straight**: 4 consecutive numbers; score = 30 points
- **Large Straight**: 5 consecutive numbers; score = 40 points
- **Yahtzee**: All 5 dice the same; score = 50 points
- **Chance**: Any combination; score = sum of all dice

## API Endpoints

### GET `/leaderboard`
Returns all players ranked by score in descending order.

**Response:**
```json
[
  {
    "gen_rank": 1,
    "username": "player1",
    "score": 250
  }
]
```

### POST `/saveUser`
Saves a player's final score to the database.

**Request Body:**
```json
{
  "username": "player1",
  "score": 250
}
```

**Response:**
```json
{
  "message": "Score saved successfully",
  "username": "player1",
  "score": 250
}
```

### GET `/rolls?n=5`
Generates random dice numbers (optional count parameter).

## Project Structure

```
YahteeGame/
├── backend/
│   ├── main.py                 # FastAPI application
│   ├── utilities/
│   │   └── logic.py           # Game logic utilities
│   ├── .env                   # Environment variables (gitignored)
│   ├── .env.example           # Example environment file
│   └── requirements.txt       # Python dependencies
├── frontend/
│   ├── public/
│   │   └── index.html         # Bootstrap integration
│   └── src/
│       ├── App.js             # Main React component
│       ├── Components/
│       │   ├── LandingPage.jsx    # Landing page with navigation
│       │   ├── YahtzeeGame.jsx    # Main game component
│       │   └── LeaderBoard.jsx    # Leaderboard display
│       └── utilities/
│           └── GameLogic.js       # Yahtzee scoring logic
├── package.json
└── README.md
```

## Development Notes

### Environment Variables
Database credentials are stored in `backend/.env` and should never be committed to version control. The `.env` file is included in `.gitignore`.

### CORS
The backend allows all origins for development. For production, update the CORS middleware in `backend/main.py` to restrict origins.

### State Management
- Landing page manages navigation between views (landing, game, leaderboard)
- Game component handles dice state, scores, and game completion
- Leaderboard fetches fresh data on mount with loading and error states

## Troubleshooting

### Backend won't start
- Ensure MySQL server is running
- Verify database credentials in `.env`
- Install all dependencies: `pip install -r requirements.txt`

### Frontend shows leaderboard errors
- Ensure backend server is running on port 8000
- Check browser console for CORS errors
- Verify database connection and table exists

### Scores not saving
- Check browser console for API errors
- Verify the `user_info` table exists in MySQL
- Ensure backend `.env` has correct credentials

## Future Enhancements

- Bonus scoring for upper section (35 points if sum ≥ 63)
- Multiple Yahtzee bonuses
- Game history per player
- User authentication with passwords
- Multiplayer support
- Sound effects and animations

## License

MIT License

## Contributing

Pull requests are welcome. For major changes, please open an issue first to discuss what you would like to change.
