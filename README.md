# 💰 WALL STREET CHALLENGE
## Race to Become the Richest Bank

An interactive, immersive educational game show for Grade 11 Mathematics (Simple Interest)

### Features

✨ **Fully Interactive Single-Page Application**
- 16:9 Widescreen Layout (optimized for projector/classroom display)
- No external dependencies (HTML5, CSS3, JavaScript)
- Smooth 60 FPS animations

🎮 **Game Elements**
- **4 Competing Teams**: Titan, Imperial, Fortune, and Legacy Banks
- **8 Rounds + Final Round**: Mathematical challenges with increasing difficulty
- **Live Scoreboard**: Real-time score tracking with team colors
- **Audio Controls**: Background music with volume adjustment
- **Spinning Wheel**: Bonus round with random rewards

🎵 **Background Music**
- Upbeat game-show style music
- Automatic looping
- User-controlled volume (default 30%)
- Music/mute toggle

🎨 **Design**
- Deep Navy Blue (#081B33) primary color
- Emerald Green (#1DB954) accents
- Gold (#FFD700) highlights
- Animated stock market background
- Dynamic glowing effects and transitions
- Team-specific color coding

📚 **Educational Content**
- **Round 1**: Simple Interest Basics
- **Round 2**: Common Misconceptions
- **Round 3**: Comparative Calculations
- **Round 4**: Risk vs. Reward Analysis
- **Round 5**: Complex Comparisons
- **Round 6**: Error Detection
- **Round 7**: CEO Decision Making
- **Round 8**: Factor Identification
- **Final Round**: Central Bank Crisis (highest rewards)

🏆 **Championship Experience**
- Grand finale with fireworks and celebration effects
- Champion card with spotlight effects
- Final scoreboard with rankings
- Victory animations

### How to Use

1. Open `index.html` in a web browser
2. Click "START GAME"
3. Select your teams (represented by animated bank cards)
4. Answer mathematical questions to earn Bank Points (BP)
5. Teams with highest scores become the richest banks!

### Technical Details

- **HTML5**: Semantic structure with canvas for background animations
- **CSS3**: Grid layouts, animations, gradients, and responsive design
- **JavaScript**: Game state management, event handling, animations
- **Web Audio API**: Sound effects generation
- **No Frameworks**: Pure vanilla JavaScript for maximum compatibility

### Browser Compatibility

- Chrome/Chromium (recommended)
- Firefox
- Safari
- Edge
- Any modern browser with HTML5 support

### Customization

Easily customize:
- Question content in `script.js` (rounds array)
- Color scheme in `styles.css` (CSS variables)
- Reward values in `script.js` (round definitions)
- Background music URL in `index.html`
- Team names and logos in `gameState.teams`

### Game Flow

```
Title Screen → Team Selection → 8 Rounds → Final Round → Champion Screen
                                  ↓
                          Live Scoreboard
```

### Audio Requirements

The game uses royalty-free background music. Current implementation uses:
- Mixkit free music: `https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3`

Replace the `<audio>` source to use different music.

### Sound Effects

- Correct answer: High-pitched "ding"
- Incorrect answer: Low buzzer tone
- Generated using Web Audio API (no external files needed)

### Teachers' Notes

- Perfect for classroom display on projectors
- Engaging competitive format motivates student participation
- Questions cover essential Simple Interest concepts
- Flexible scoring system allows manual adjustments
- Can be paused at any time using music controls

### Future Enhancements

- Additional round categories
- Student name entry
- Round time adjustment
- Custom question banks
- Server-based score tracking
- Multiplayer network support

---

**Created for Grade 11 Mathematics Education**
*Unit 3 Lesson 1: Simple Interest*
