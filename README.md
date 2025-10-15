# Love Extension 💖

A beautiful VS Code extension that transforms your coding environment with a soothing mauve theme and delivers personalized, timed messages to keep you motivated and focused during long coding sessions.

## ✨ Features

- **🎨 Mauve Theme**: A carefully crafted color scheme that reduces eye strain and creates a calming workspace
- **💌 Timed Messages**: Customizable pop-up messages that appear at specified intervals
- **❤️ Heart Emoji Greetings**: Warm, encouraging messages with heart emojis
- **⚙️ Easy Configuration**: Simple settings to personalize your experience
- **🔄 Auto-refresh**: Messages automatically cycle through your custom list

## 🚀 Installation

### Method 1: From Source (Recommended for Development)

1. **Clone the repository**:
   ```bash
   git clone https://github.com/ellango2612/love-extension.git
   cd love-extension
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Build the extension**:
   ```bash
   npm run compile
   ```

4. **Install the extension**:
   ```bash
   code --install-extension love-extension@0.0.1
   ```

### Method 2: Manual Installation

1. Download the `love.zip` file from the repository
2. Extract the contents
3. In VS Code, go to Extensions (`Ctrl+Shift+X`)
4. Click the "..." menu and select "Install from VSIX..."
5. Select the extracted extension folder

## 🎯 Usage

### Activating the Mauve Theme

1. Open VS Code Command Palette (`Ctrl+Shift+P` or `Cmd+Shift+P` on macOS)
2. Type `Preferences: Color Theme`
3. Select "Love Extension Mauve" from the theme list
4. Enjoy your new calming workspace! 🎨

### Configuring Timed Messages

1. Open VS Code Settings (`Ctrl+,` or `Cmd+,` on macOS)
2. Search for "Love Extension"
3. Configure the following settings:

#### Available Settings

```json
{
  "loveExtension.enabled": true,
  "loveExtension.messageInterval": 30,
  "loveExtension.messages": [
    "💖 Keep up the amazing work!",
    "❤️ Remember to take breaks!",
    "💕 Stay hydrated and healthy!",
    "💗 You're doing great!",
    "💝 Take a moment to breathe!"
  ],
  "loveExtension.showHeartEmojis": true,
  "loveExtension.notificationType": "info"
}
```

#### Setting Descriptions

- **`loveExtension.enabled`**: Enable/disable the extension (default: `true`)
- **`loveExtension.messageInterval`**: Time between messages in minutes (default: `30`)
- **`loveExtension.messages`**: Array of custom messages to display
- **`loveExtension.showHeartEmojis`**: Include heart emojis in messages (default: `true`)
- **`loveExtension.notificationType`**: Type of notification (`info`, `warning`, `error`)

### Customizing Messages

You can add your own personalized messages by editing the `loveExtension.messages` array in your VS Code settings:

```json
"loveExtension.messages": [
  "💖 You've got this!",
  "❤️ Take a coffee break!",
  "💕 Remember to stretch!",
  "💗 Your code is beautiful!",
  "💝 Stay positive and keep coding!"
]
```

## 🛠️ Development

### Prerequisites

- [Node.js](https://nodejs.org/) (version 14 or higher)
- [VS Code](https://code.visualstudio.com/)
- [Git](https://git-scm.com/)

### Building from Source

1. **Clone and setup**:
   ```bash
   git clone https://github.com/ellango2612/love-extension.git
   cd love-extension
   npm install
   ```

2. **Compile TypeScript**:
   ```bash
   npm run compile
   ```

3. **Run in development mode**:
   - Press `F5` in VS Code to open a new Extension Development Host window
   - The extension will be loaded in the new window

4. **Package for distribution**:
   ```bash
   npm run package
   ```

### Project Structure

```
love-extension/
├── src/
│   ├── extension.ts          # Main extension logic
│   ├── theme/
│   │   └── mauve-theme.json  # Mauve color theme
│   └── messages/
│       └── default-messages.ts # Default message templates
├── package.json              # Extension manifest
├── tsconfig.json            # TypeScript configuration
└── README.md                # This file
```

## 🎨 Theme Details

The Love Extension includes a carefully designed mauve color scheme:

- **Background**: Soft mauve tones that reduce eye strain
- **Syntax Highlighting**: Complementary colors for better code readability
- **UI Elements**: Consistent mauve palette throughout the interface
- **Accessibility**: High contrast ratios for better visibility

## 🔧 Troubleshooting

### Extension Not Working

1. **Check if extension is enabled**:
   - Go to Extensions (`Ctrl+Shift+X`)
   - Search for "Love Extension"
   - Ensure it's enabled

2. **Reload VS Code**:
   - Press `Ctrl+Shift+P` and run "Developer: Reload Window"

3. **Check settings**:
   - Verify `loveExtension.enabled` is set to `true`

### Messages Not Appearing

1. **Check message interval**:
   - Ensure `loveExtension.messageInterval` is set to a reasonable value (e.g., 30 minutes)

2. **Verify message array**:
   - Make sure `loveExtension.messages` contains at least one message

3. **Check notification settings**:
   - Ensure VS Code notifications are enabled

### Theme Not Applying

1. **Manually select theme**:
   - Press `Ctrl+Shift+P`
   - Type "Preferences: Color Theme"
   - Select "Love Extension Mauve"

2. **Restart VS Code**:
   - Close and reopen VS Code

## 🤝 Contributing

We welcome contributions! Here's how you can help:

1. **Fork the repository**
2. **Create a feature branch**:
   ```bash
   git checkout -b feature/amazing-feature
   ```
3. **Make your changes**
4. **Commit your changes**:
   ```bash
   git commit -m 'Add amazing feature'
   ```
5. **Push to the branch**:
   ```bash
   git push origin feature/amazing-feature
   ```
6. **Open a Pull Request**

### Ideas for Contributions

- 🎨 Additional color themes
- 💬 More message templates
- ⏰ Customizable timing options
- 🌍 Internationalization support
- 🎵 Sound notifications
- 📊 Usage statistics

## 📝 Changelog

### Version 0.0.1
- Initial release
- Mauve theme implementation
- Timed message system
- Heart emoji greetings
- Basic configuration options

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Inspired by the need for a more personalized coding environment
- Built with love for the developer community
- Special thanks to all contributors and users

## 📞 Support

- 🐛 **Bug Reports**: [Open an issue](https://github.com/ellango2612/love-extension/issues)
- 💡 **Feature Requests**: [Start a discussion](https://github.com/ellango2612/love-extension/discussions)
- 📧 **Contact**: [GitHub Profile](https://github.com/ellango2612)

---

**Made with 💖 for developers who code with love**

*Happy coding!* ✨
