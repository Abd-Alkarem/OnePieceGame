# ⚔️ ONE PIECE TEAM BATTLE ⚔️

A strategic turn-based One Piece character battle game where two players compete to build the strongest crew!

## 🎮 Game Features

### Core Gameplay
- **Alternating Turns**: Players take turns receiving ONE random character per turn
- **Strategic Placement**: Drag characters to specific crew roles (Captain, Vice Captain, Tank, Assassin, Support x2)
- **One Reroll Per Player**: Each player can reroll their current character once during the entire game
- **Auto-Complete**: Game automatically ends when both players fill all 6 roles
- **Power Calculation**: Different roles have different power multipliers:
  - 👑 Captain: 1.5x
  - ⭐ Vice Captain: 1.3x
  - 🛡️ Tank: 1.2x
  - 🗡️ Assassin: 1.2x
  - 💚 Support 1 & 2: 1.0x

### Visual Features
- **One Piece Themed UI**: Orange, gold, and red color scheme inspired by the Straw Hat Pirates
- **Smooth Animations**:
  - Floating header
  - Card entrance animations
  - Pulsing power stats
  - Glowing effects on hover
  - Slot fill animations
  - Winner celebration with crown icon
  - Confetti explosion
- **Victory Celebration**:
  - Musical victory sound (Web Audio API)
  - Confetti animation with One Piece colors
  - Glowing winner announcement
  - Animated crown above winning team

### Character System
- **70+ One Piece Characters** from various factions:
  - Straw Hat Pirates
  - Marines & World Government
  - Yonko & Commanders
  - Warlords
  - Supernovas
  - Revolutionary Army
  - Legendary Characters (Roger, Rocks, Imu, etc.)
- **Real Character Images**: 30+ characters have actual One Piece images from the "Characters Images" folder
- **Fallback Avatars**: Characters without images use generated avatars
- **Power Ratings**: Characters range from 68 (Buggy) to 100 (Kaido, Whitebeard, Roger, Imu)

## 🚀 How to Run

1. **Start the local server**:
   ```bash
   python -m http.server 8000
   ```

2. **Open in browser**:
   ```
   http://localhost:8000
   ```

3. **Play the game**:
   - Click "Start Battle"
   - Player 1 receives a random character
   - Drag the character to any crew role
   - (Optional) Click "Reroll" to get a different character
   - Turn switches to Player 2
   - Repeat until all roles are filled
   - Winner is announced with celebration!

## 📁 Project Structure

```
Hussein Test/
├── index.html              # Main HTML structure
├── styles-onepiece.css     # One Piece themed CSS with animations
├── script.js               # Game logic and functionality
├── characters.js           # Character database (70+ characters)
├── Characters Images/      # Folder with 30+ character images
├── image-test.html         # Image testing page
└── README.md              # This file
```

## 🎨 Customization

### Adding More Character Images

The game already includes 30+ real character images in the `Characters Images/` folder! To add more:

1. Add your image files (PNG/JPG/WEBP/AVIF) to the `Characters Images/` folder
2. Update `characters.js`:
   ```javascript
   { name: "Character Name", power: 85, icon: "🎯", image: "Characters Images/yourimage.png" }
   ```

The game automatically falls back to generated avatars if images fail to load.

**Current characters with real images:**
- Straw Hats: Luffy, Zoro, Nami, Sanji, Chopper, Robin, Franky, Brook
- Marines: Akainu, Garp, Sengoku
- Yonko: Shanks, Whitebeard
- Warlords: Kuma
- Supernovas: Law, Kid, Killer, X Drake, Bonney
- Legends: Ace, Yamato, Rayleigh, Enel, Dragon, Roger, Rocks, Shiki, Vegapunk, Saturn, Imu

### Modifying Colors

Edit `styles-onepiece.css` to change the color scheme:
- Main colors: `#FFD700` (gold), `#FF6347` (tomato red), `#FF4500` (orange red)
- Background: Dark blue gradient
- Accents: Various One Piece themed colors

### Adding More Characters

Edit `characters.js` and add new characters to the array:
```javascript
{ 
    name: "Character Name", 
    power: 85, 
    icon: "🎯", 
    image: "https://your-image-url.com/image.png" 
}
```

## 🎵 Audio Features

- **Victory Sound**: Automatically plays a cheerful melody when the game ends
- **Web Audio API**: No external audio files needed
- **Browser Compatible**: Works in all modern browsers

## 🌟 Technical Highlights

- **ES6 Modules**: Clean code organization
- **Drag & Drop API**: Intuitive character placement
- **CSS Animations**: Smooth, performant animations
- **Responsive Design**: Works on desktop and mobile
- **No Dependencies**: Pure vanilla JavaScript, HTML, and CSS

## 🐛 Troubleshooting

**Images not loading?**
- The game uses DiceBear API for generated avatars
- If avatars don't load, check your internet connection
- Fallback system ensures the game always works

**Sound not playing?**
- Some browsers require user interaction before playing audio
- Click anywhere on the page if sound doesn't play automatically

**Game not starting?**
- Make sure you're using a modern browser (Chrome, Firefox, Edge, Safari)
- Check browser console (F12) for any errors
- Ensure the server is running on port 8000

## 📝 Game Rules

1. Players alternate turns receiving random characters
2. Each turn, drag your character to an empty role slot
3. Once placed, characters cannot be moved
4. Each player gets ONE reroll for the entire game
5. Game ends when all 12 roles are filled (6 per player)
6. Highest total power wins!

## 🎯 Strategy Tips

- **Captain role** has the highest multiplier (1.5x) - save it for your strongest character
- **Vice Captain** (1.3x) is also valuable
- Use your reroll wisely - save it for weak characters in important roles
- Balance is key - a weak captain can lose you the game!

## 📜 License

This is a fan-made game inspired by One Piece. All character names and concepts belong to Eiichiro Oda and Shueisha.

---

**Enjoy the battle! May the strongest crew win! 🏴‍☠️**
