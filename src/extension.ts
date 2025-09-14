import * as vscode from 'vscode';

const pinkTheme = {
    "editor.background": "#ffe4e1",
    "editor.foreground": "#8b008b",
    "activityBar.background": "#880e4bff",
    "sideBar.background": "#ffc0cb",
    "statusBar.background": "#c4096cff",
    "titleBar.activeBackground": "#8a4366ff"
};

// Some fun random messages
const randomMessages = [
    "💖 Love chu duduu",
    "💌 miss you lotssss",
    "🌸 Don't worry be happy",
    "✨ You're the brightest star!",
    "💗 I love you!"
];

export function activate(context: vscode.ExtensionContext) {
    vscode.window.showInformationMessage("💖 Love Extension Activated!");

    // Register a simple command
    const disposable = vscode.commands.registerCommand('love-extension.helloWorld', () => {
        const msg = randomMessages[Math.floor(Math.random() * randomMessages.length)];
        vscode.window.showInformationMessage(msg);
    });

    context.subscriptions.push(disposable);

    // Random pop-ups every 10 seconds
    const interval = setInterval(() => {
        const msg = randomMessages[Math.floor(Math.random() * randomMessages.length)];
        vscode.window.showInformationMessage(msg);
    }, 10000);

    context.subscriptions.push({ dispose: () => clearInterval(interval) });

    // Apply pink editor theme dynamically
    vscode.workspace.getConfiguration().update(
    'workbench.colorCustomizations',
    pinkTheme,  // directly pass the object
    vscode.ConfigurationTarget.Global
);
}


export function deactivate() {
    // Optional: Reset theme when extension deactivates
    vscode.workspace.getConfiguration().update('workbench.colorCustomizations', {}, vscode.ConfigurationTarget.Global);
}
