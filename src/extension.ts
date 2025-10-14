import * as vscode from 'vscode';

const mauveTheme = {
    // Light mauve theme using #C292A1 with complementary colors
    "editor.background": "#faf8f9",
    "editor.foreground": "#000000",
    "activityBar.background": "#C292A1",
    "sideBar.background": "#f7f4f5",
    "statusBar.background": "#e6d5da",
    "titleBar.activeBackground": "#d4b8c0",
    "panel.background": "#faf8f9",
    "terminal.background": "#faf8f9",
    "tab.activeBackground": "#f0e6ea",
    "tab.inactiveBackground": "#faf8f9",
    "editorGroupHeader.tabsBackground": "#f0e6ea",
    "editorLineNumber.foreground": "#000000",
    "editorLineNumber.activeForeground": "#000000",
    "scrollbarSlider.background": "#d4b8c0",
    "scrollbarSlider.hoverBackground": "#C292A1",
    "scrollbarSlider.activeBackground": "#b88595",
    
    // Complementary colors for coding
    "editor.selectionBackground": "#f0e6ea",
    "editor.selectionHighlightBackground": "#e6d5da",
    "editor.wordHighlightBackground": "#f0e6ea",
    "editor.wordHighlightBorder": "#d4b8c0",
    "editorBracketMatch.background": "#e6d5da",
    "editorBracketMatch.border": "#C292A1",
    "editorIndentGuide.background": "#d4b8c0",
    "editorIndentGuide.activeBackground": "#C292A1",
    "editorRuler.foreground": "#d4b8c0",
    
    // Mauve accents for syntax highlighting
    "editorCursor.foreground": "#000000",
    "editorWhitespace.foreground": "#d4b8c0",
    "editorLineHighlight.background": "#f0e6ea",
    "editorLineHighlight.border": "#d4b8c0",
    
    // Panel and sidebar with your mauve color
    "panelTitle.activeBorder": "#C292A1",
    "panelTitle.activeForeground": "#000000",
    "panelTitle.inactiveForeground": "#000000",
    "sideBarTitle.foreground": "#000000",
    
    // Status bar with mauve tint
    "statusBar.foreground": "#000000",
    "statusBarItem.hoverBackground": "#f0e6ea",
    
    // Activity bar with your specific mauve
    "activityBar.foreground": "#000000",
    "activityBar.inactiveForeground": "#000000",
    "activityBarBadge.background": "#000000",
    "activityBarBadge.foreground": "#faf8f9",
    
    // Input and UI elements using your mauve
    "input.background": "#faf8f9",
    "input.border": "#d4b8c0",
    "inputOption.activeBorder": "#C292A1",
    "dropdown.background": "#faf8f9",
    "dropdown.border": "#d4b8c0",
    "button.background": "#C292A1",
    "button.hoverBackground": "#b88595",
    "button.foreground": "#000000",
    "progressBar.background": "#C292A1",
    
    // Additional elements with your mauve color
    "list.activeSelectionBackground": "#f0e6ea",
    "list.activeSelectionForeground": "#000000",
    "list.hoverBackground": "#f0e6ea",
    "list.inactiveSelectionBackground": "#e6d5da",
    "tree.indentGuidesStroke": "#d4b8c0",
    "editorWidget.background": "#faf8f9",
    "editorWidget.border": "#d4b8c0",
    "peekView.border": "#C292A1",
    "peekViewEditor.background": "#faf8f9",
    "peekViewResult.background": "#f0e6ea",
    
    // More UI elements
    "notificationCenter.border": "#C292A1",
    "notificationToast.border": "#C292A1",
    "notificationLink.foreground": "#000000",
    "textBlockQuote.background": "#f0e6ea",
    "textBlockQuote.border": "#d4b8c0",
    "textCodeBlock.background": "#f0e6ea",
    "textPreformat.foreground": "#000000",
    "textSeparator.foreground": "#d4b8c0",
    
    // Additional text colors to ensure everything is black
    "tab.activeForeground": "#000000",
    "tab.inactiveForeground": "#000000",
    "sideBar.foreground": "#000000",
    "sideBarSectionHeader.foreground": "#000000",
    "panel.foreground": "#000000",
    "panelTitle.foreground": "#000000",
    "terminal.foreground": "#000000",
    "titleBar.activeForeground": "#000000",
    "titleBar.inactiveForeground": "#000000",
    "input.foreground": "#000000",
    "dropdown.foreground": "#000000",
    "list.foreground": "#000000",
    "editorWidget.foreground": "#000000",
    "peekViewEditor.foreground": "#000000",
    "peekViewResult.foreground": "#000000"
};

// Some fun random messages
const randomMessages = [
    "💖 Love chu duduu",
    "💌 miss you lotssss",
    "🌸 Don't worry be happy",
    "✨ You're the brightest star!",
    "💗 I love you!",
    "🌺 Keep spreading love!",
    "💕 You're amazing!",
    "🦋 Beautiful code, beautiful soul!",
    "🌹 Coding with love!",
    "💝 Thank you for being awesome!"
];

export function activate(context: vscode.ExtensionContext) {
    // Show welcome message with more love
    vscode.window.showInformationMessage("💖 Love Extension Activated! 💖 Enjoy your elegant mauve coding environment! 🌸");
    
    // Apply mauve theme immediately
    applyMauveTheme();

    // Register the hello world command
    const helloCommand = vscode.commands.registerCommand('love-extension.helloWorld', () => {
        const msg = randomMessages[Math.floor(Math.random() * randomMessages.length)];
        vscode.window.showInformationMessage(msg);
    });

    // Register a command to toggle mauve theme
    const toggleThemeCommand = vscode.commands.registerCommand('love-extension.togglePinkTheme', () => {
        const config = vscode.workspace.getConfiguration();
        const currentCustomizations = config.get('workbench.colorCustomizations', {});
        
        if (Object.keys(currentCustomizations).length === 0) {
            applyMauveTheme();
            vscode.window.showInformationMessage("🌸 Elegant mauve theme activated! 💖");
        } else {
            config.update('workbench.colorCustomizations', {}, vscode.ConfigurationTarget.Global);
            vscode.window.showInformationMessage("💔 Mauve theme deactivated");
        }
    });

    context.subscriptions.push(helloCommand, toggleThemeCommand);

    // Random love pop-ups every 15 seconds (less frequent)
    const interval = setInterval(() => {
        const msg = randomMessages[Math.floor(Math.random() * randomMessages.length)];
        vscode.window.showInformationMessage(msg);
    }, 15000);

    context.subscriptions.push({ dispose: () => clearInterval(interval) });

    // Add heart decorations to the status bar
    const statusBarItem = vscode.window.createStatusBarItem(vscode.StatusBarAlignment.Right, 100);
    statusBarItem.text = "💖 Love Mode";
    statusBarItem.tooltip = "Love Extension is active! Click to send love!";
    statusBarItem.command = 'love-extension.helloWorld';
    statusBarItem.show();
    context.subscriptions.push(statusBarItem);
}

function applyMauveTheme() {
    vscode.workspace.getConfiguration().update(
        'workbench.colorCustomizations',
        mauveTheme,
        vscode.ConfigurationTarget.Global
    );
}


export function deactivate() {
    // Optional: Reset theme when extension deactivates
    vscode.workspace.getConfiguration().update('workbench.colorCustomizations', {}, vscode.ConfigurationTarget.Global);
}
