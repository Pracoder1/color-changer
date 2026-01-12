# Color Changer

An interactive color-changing application that allows users to explore different colors, gradients, and animated rainbow modes with various controls and customization options.

## ✨ Features

- **Random Color Generator**: Instantly generate random colors from a predefined palette
- **Gradient Backgrounds**: Create smooth color transitions with two random colors
- **Rainbow Mode**: Automatic color cycling with adjustable speed
- **Preset Colors**: Quick access to popular color selections
- **Speed Control**: Adjustable animation speed for rainbow mode
- **Real-time Display**: See color codes and preview colors instantly
- **Keyboard Shortcuts**: Spacebar for random colors, R/S keys for rainbow mode
- **Responsive Design**: Works on all device sizes

## 🚀 Live Demo

Open the HTML file in any modern browser to interact with the color changer.

## 🛠️ How to Use

1. Open `.html` in your web browser
2. Use the "Random Color" button to generate random colors
3. Click "Gradient Background" for smooth color transitions
4. Activate "Rainbow Mode" for automatic color cycling
5. Select preset colors for instant color changes
6. Adjust animation speed using the slider
7. Use "Stop Rainbow" to pause automatic changes

## 🧩 Code Structure

### HTML Components
- Color display area showing current color
- Color code display with hex values
- Control buttons for different modes
- Preset color palette
- Speed adjustment slider
- Container for all interactive elements

### JavaScript Functions
- `changeRandomColor()` - Generate and apply random colors
- `changeGradient()` - Create and apply gradient backgrounds
- `startRainbowMode()` - Begin automatic color cycling
- `stopRainbowMode()` - Stop automatic color cycling
- `updateSpeed()` - Adjust animation speed
- `setColor(color)` - Apply specific color from presets

### CSS Classes
- `.color-display` - Large color preview area
- `.color-code` - Hex code display
- `.preset-color` - Individual color swatches
- `.random-btn` - Random color button styling
- `.gradient-btn` - Gradient button styling
- `.rainbow-btn` - Rainbow mode button styling

## 🔧 Key JavaScript Concepts Used

- **Event handling**: Button clicks, keyboard events
- **Random number generation**: `Math.random()` for color selection
- **`setInterval()` and `clearInterval()`**: Animation control
- **DOM manipulation**: Updating styles and content
- **Array methods**: Storing and accessing color palettes
- **String manipulation**: Building hex color codes
- **Conditional logic**: Managing different modes
- **Animation control**: Speed adjustments and timing

## 🎨 Styling Features

- Modern glass-morphism design
- Smooth transitions and animations
- Responsive layout for all devices
- Interactive hover effects
- Gradient backgrounds
- Custom scrollbars
- Professional typography

## 🧮 Color Generation Logic

The application handles multiple color modes:
- **Random colors**: Select from predefined palette
- **Gradients**: Combine two random colors with directional angles
- **Rainbow mode**: Automatic cycling through colors
- **Preset selection**: Direct color application

## 🐛 Known Issues

- None currently identified

## 🚧 Future Enhancements

- Add custom color picker
- Implement HSL/RGB color modes
- Add color history tracking
- Include color palette saving
- Add export functionality for color schemes
- Implement more gradient types (radial, conic)
- Add color accessibility checker

## 🤝 Contributing

Feel free to fork this repository and submit pull requests for improvements.

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

Built with vanilla JavaScript to demonstrate color manipulation, animation techniques, and interactive web development concepts.
