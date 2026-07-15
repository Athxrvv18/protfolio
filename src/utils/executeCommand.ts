const aliases: Record<string, string> = {
  h: "help",
  "?": "help",

  cls: "clear",

  ls: "projects",
  dir: "projects",

  cv: "resume",

  gh: "github",

  li: "linkedin",

  mail: "contact",
};

export function executeCommand(command: string): string {
  const cmd = aliases[command.toLowerCase()] ?? command.toLowerCase();

  switch (cmd) {
    case "help":
      return `
Available Commands

about
skills
projects
experience
education
certificates
resume
github
linkedin
contact
theme
clear

Aliases

h
?
cls
ls
dir
cv
gh
li
mail
`;

    case "about":
      return `Your about text`;

    case "skills":
      return `Your skills`;

    case "projects":
      return `Your projects`;

    case "experience":
      return `Your experience`;

    case "education":
      return `Your education`;

    case "certificates":
      return `Your certificates`;

    case "resume":
      return `Opening resume...`;

    case "github":
      window.open("https://github.com/YOUR_GITHUB", "_blank");
      return "Opening GitHub...";

    case "linkedin":
      window.open("https://linkedin.com/in/YOUR_LINKEDIN", "_blank");
      return "Opening LinkedIn...";

    case "contact":
      return `
Email:
your@email.com

Phone:
+91 XXXXX XXXXX
`;

    case "theme":
      return "Theme system coming soon...";

    case "clear":
      return "__CLEAR__";

case "iot":
  return `
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

⚡ IoT & Embedded Systems Projects

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. Smart Library Management System

Tech Stack
• Raspberry Pi 4
• Python
• Tkinter
• MySQL
• USB Barcode Scanner

Features
• QR/Barcode based Issue & Return
• Student Authentication
• Inventory Management
• LCD Display
• Database Integration

Status
✔ Completed

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. Smart Home Automation

Tech Stack
• ESP32
• MQTT
• Relay Module

Features
• Mobile App Control
• WiFi Automation
• Real-time Monitoring

Status
🚧 In Progress

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
`;
    default:
      return `Command not found: ${command}

Type 'help' to view available commands.`;
  }
}