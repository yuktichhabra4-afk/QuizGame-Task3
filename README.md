# Quiz Application

A dynamic, interactive quiz web application built with HTML, CSS, and JavaScript. Features timed questions with multiple categories and difficulty levels.

## Features

- **Timed Questions**: Each question has a 15-second timer with color-coded urgency (green → orange → red)
- **Category & Difficulty Filtering**: Filter quiz questions by category and difficulty level
- **Multiple Question Types**: Support for multiple-choice and fill-in-the-blank questions
- **Score Tracking**: Automatic score calculation and display upon quiz completion
- **Responsive Design**: Clean, user-friendly interface
- **Navigation Controls**: Home and Restart buttons for easy navigation
- **Shuffle Questions**: Questions and options are randomly shuffled for variety

## File Structure

```
Quiz/
├── Index.html          # Home page / quiz selection interface
├── quiz.html           # Main quiz interface
├── script.js           # Home page logic and question bank
├── quiz-script.js      # Quiz game logic and timer management
├── style.css           # Styling for all pages
└── README.md           # This file
```

## How to Use

1. **Start the Quiz**: Open `Index.html` in your web browser
2. **Select Preferences**: Choose a category and difficulty level
3. **Answer Questions**: Select your answer before the 15-second timer expires
4. **View Score**: After 10 questions, see your final score
5. **Restart or Return Home**: Use the buttons to navigate as desired

## Technical Details

### Quiz Logic (`quiz-script.js`)
- Loads questions based on selected category and difficulty from localStorage
- Randomly selects 10 questions from filtered pool
- Manages 15-second timer per question with visual feedback
- Tracks correct/incorrect answers in real-time
- Displays correct answer after selection

### Styling (`style.css`)
- Responsive button layouts
- Timer color transitions based on time remaining
- Visual feedback for correct/incorrect answers
- Hidden/visible state management for UI elements

### Question Bank (`script.js`)
- Stores all quiz questions with metadata (category, difficulty, options, answer)
- Implements shuffle algorithm for randomization
- Manages localStorage for user selections

## How to Run

1. Save all files in the same directory
2. Open `Index.html` in any modern web browser
3. Start taking the quiz!

## Browser Compatibility

Works on all modern browsers that support:
- ES6 JavaScript
- CSS Flexbox
- localStorage API
- DOM manipulation

## Future Enhancements

- Add more question categories
- Implement difficulty progression
- Add analytics dashboard
- Export score history
- Multiplayer mode
