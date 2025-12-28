# 🎱 Pocket My Number

An interactive phone number input experience disguised as a real pool game. Built for a bad UX, it's intentionally difficult to use but visually appealing, functional and surprisingly fun!

> **Play pool to enter your phone number!** Sink numbered balls (0-9) into pockets to add digits. Each ball you pocket adds a digit to your number. Miss the cue ball and start over!

## Features

- **Realistic Pool Physics** - Full 2D physics simulation with ball-to-ball collisions, cushion bounces, and friction
- **Multi-Country Support** - 8 countries with proper phone formatting (Zimbabwe, US, UK, South Africa, Kenya, Nigeria, India, Australia)
- **Mobile Optimized** - Fully responsive with touch controls and haptic feedback
- **Sound & Haptics** - Web Audio API sound effects and vibration feedback
- **Beautiful Design** - Realistic pool table with 3D beveled cushions, shadows, and lighting effects
- **Endless Gameplay** - Balls respawn after 2 seconds, keeping the challenge going
- **LocalStorage** - Saves your phone number and preferences

## How to Play

1. **Aim** - Move your mouse/finger to aim the cue stick at the white cue ball
2. **Set Power** - Drag the power meter (or tap on it) to set shot strength
3. **Shoot** - Click/tap on the table to take your shot
4. **Pocket Numbers** - Sink numbered balls (0-9) into any pocket to add digits to your phone number
5. **Complete** - Fill in all digits for your country's phone format and submit!

**Warning:** If you pocket the white cue ball, it's a scratch and it resets to the starting position!

## 🚀 Live Demo

**[Play Pocket My Number ](https://pocket-my-number.nditaku.co.zw/)**

## Technologies Used

- **HTML5 Canvas** - For rendering the pool table and physics simulation
- **ES6 Modules** - Clean, modular JavaScript architecture
- **Tailwind CSS v4.1** - For UI components and responsive design
- **Web Audio API** - Procedural sound generation
- **Vibration API** - Haptic feedback on mobile devices
- **LocalStorage API** - Data persistence

## Project Structure

```
pocket-my-number/
├── index.html              # Main HTML file
├── styles.css              # Custom CSS styles
└── js/
    ├── main.js            # Entry point
    ├── core/              # Core game logic
    │   ├── PoolGame.js
    │   ├── GameConfig.js
    │   └── CountryCodeData.js
    ├── physics/           # Physics engine
    │   ├── PhysicsEngine.js
    │   └── BallManager.js
    ├── rendering/         # Visual rendering
    │   ├── TableRenderer.js
    │   └── BallRenderer.js
    ├── input/             # User input
    │   ├── MouseHandler.js
    │   └── PowerMeter.js
    ├── ui/                # UI components
    │   ├── DisplayManager.js
    │   ├── Controls.js
    │   └── CountrySelector.js
    └── utils/             # Utilities
        ├── ColorUtils.js
        ├── SoundManager.js
        └── SettingsManager.js
```

## Running Locally

This is a static website with no build step required!

### Option 1: Direct File

Simply open `index.html` in your web browser.

Then visit `http://localhost:8000` in your browser.

## Design Philosophy

This project was created as a **"bad UX" challenge** intentionally making a simple task (entering a phone number) unnecessarily complex and entertaining. Despite being "bad UX," the game features:

- High-quality graphics and animations
- Realistic physics simulation
- Responsive design across all devices
- Accessibility considerations (sound/vibration toggles)

The result is a delightfully frustrating yet fun experience!

## Contributing

Contributions, issues, and feature requests are welcome!

### How to Contribute

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Ideas for Contributions

- Add more countries and phone formats
- Improve mobile touch controls
- Add new game modes (timed challenges, accuracy scoring)
- Enhance visual effects (particle effects on ball pocketing)
- Add keyboard controls
- Create difficulty levels
- Add achievements system

## License

This project is open source and available under the [MIT License](LICENSE).

## Author

**Takunda Nyan'ara**

- Website: [nditaku.co.zw](https://nditaku.co.zw)
- GitHub: [@NDITAKUNDA](https://github.com/NDITAKUNDA)

## Acknowledgments

- Inspired by bad UX challenges and creative form designs
- Physics calculations based on elastic collision mathematics
- Community feedback and contributions

---

**Made with ❤️ by [Takunda Nyan'ara](https://nditaku.co.zw)**

If you found this project interesting, feel free to ⭐ star it on GitHub!
