# Shortcut matrix

“Physical” means the label printed on the selected Windows keyboard. The MacBook built-in keyboard keeps normal macOS behavior.

## Core modifier translation

| Physical Windows input | macOS receives | Apple symbol |
|---|---|---|
| Ctrl | Command | `⌘` |
| Windows key | Control | `⌃` |
| Alt | Option | `⌥` |
| Shift | Shift | `⇧` |

### Reading shortcuts shown by a Mac app

| If the Mac app shows | Press on the Windows keyboard |
|---|---|
| `⌘ Command` | `Ctrl` |
| `⌃ Control` | `Windows` key |
| `⌥ Option` | `Alt` |
| `⇧ Shift` | `Shift` |

Examples:

- `⌘C` → physical `Ctrl+C`
- `⌥⇧F` → physical `Alt+Shift+F`
- `⌃K` → physical `Win+K`, unless that combination is reserved below

Explicit Windows Keyboard for Mac rules take priority over the general modifier
translation. If a third-party app shortcut overlaps a listed rule, choose a
different shortcut in that app.

## Automatic Ctrl shortcuts

Because physical Ctrl becomes Command before complex rules are evaluated, these work without one rule per letter:

| Physical shortcut | Effective macOS shortcut | Behavior |
|---|---|---|
| Ctrl+C / V / X | Command+C / V / X | Copy / Paste / Cut |
| Ctrl+A / F / P | Command+A / F / P | Select All / Find / Print |
| Ctrl+S / O / N | Command+S / O / N | Save / Open / New |
| Ctrl+Z | Command+Z | Undo |
| Ctrl+W / T / R / L | Command equivalents | Common document/browser behavior |
| Ctrl+Plus / Minus / 0 | Command equivalents | Zoom |
| Ctrl+Shift+3 | Command+Shift+3 | Full-screen screenshot |
| Ctrl+Shift+4 | Command+Shift+4 | Selected-area screenshot |
| Ctrl+Shift+5 | Command+Shift+5 | Screenshot and recording controls |
| Ctrl+Space | Option+Escape in VS Code, otherwise normal translation | Trigger Suggest in the VS Code editor (device-scoped edition) |

The final screenshot action still follows the macOS Screenshot shortcut settings. If those shortcuts were customized, the customized macOS action runs.

## Explicit compatibility rules

| Physical shortcut | macOS action |
|---|---|
| Ctrl+Y | Redo (`Command+Shift+Z`) |
| Ctrl+Tab / Ctrl+Shift+Tab | Next / previous tab |
| Ctrl+F4 | Close active document or tab |
| Ctrl+Arrow | Move by word or paragraph |
| Ctrl+Shift+Arrow | Select by word or paragraph |
| Ctrl+Backspace / Delete | Delete previous / next word |
| Home / End in a text control | Start / end of line |
| Ctrl+Home / End in a text control | Start / end of document |
| Home / End outside a text control | Native app behavior, normally top / bottom of page content |
| Alt+Tab / Alt+Shift+Tab | Switch apps forward / backward |
| Alt+F4 in Chrome, Edge, Safari, Firefox, Brave, or Opera | Close the current window, including all of its tabs (`Command+Shift+W`) |
| Alt+F4 in Finder | Close the front Finder window regardless of its tab count |
| Alt+F4 in other apps | Close the front window (`Command+W`) |
| Ctrl+H in Safari, Chrome, Edge, or Brave | Open History (`Command+Y`) |
| Ctrl+H in Firefox or Opera | Open History (`Command+Shift+H`) |
| Alt+Left / Right | Navigate back / forward |
| Ctrl+Shift+Esc | Force Quit window |
| Ctrl+Alt+Delete | Lock screen |
| Print Screen | Full-screen screenshot |
| Alt+Print Screen | Window screenshot |

This preserves the Windows distinction between `Alt+F4` and `Ctrl+F4`:
`Alt+F4` closes the active top-level window, while `Ctrl+F4` closes only the
active document or tab. Closing a macOS window does not quit the app.
The first Finder use may ask for macOS Automation permission so
Karabiner-Elements can control Finder.

## Function keys

On selected Windows keyboards, physical `F1` through `F12` remain standard
function keys even when macOS is configured to use that row for brightness,
media, and other special features. Explicit rules such as `Alt+F4`, `Ctrl+F4`,
Finder `F2`, and browser `F5` take priority.

## Windows-key shortcuts

| Physical shortcut | macOS action |
|---|---|
| Win+Space | Switch input source |
| Tap Windows key | Spotlight |
| Win+R / Win+S | Spotlight |
| Win+E | Finder |
| Win+I | System Settings |
| Win+L | Lock screen |
| Win+Tab | Mission Control |
| Win+D | Show Desktop |
| Win+M | Minimize the active app’s windows |
| Win+. | Emoji & Symbols |
| Win+Left / Right | Tile window left / right |
| Win+Up | Fill desktop |
| Win+Down | Return to previous window size |
| Win+Shift+S | Selected-area screenshot |

The Windows-key tap, `Win+R`, and `Win+S` intentionally open the same Spotlight
search interface. They provide familiar entry points for Start, Run, and Search;
`Win+R` does not open a Windows-style Run dialog or change Spotlight's mode.
Release a standalone Windows-key tap within 250 ms.

Window tiling uses Apple’s native macOS 15+ shortcuts and needs no Rectangle or other window manager.

`Win+Space` is bound at installation time to the Input Sources shortcut enabled
on that particular Mac. Spotlight actions emit the native Apple Spotlight
key event and therefore do not depend on that Mac's Spotlight shortcut.

## Finder

| Physical shortcut | Finder behavior |
|---|---|
| Ctrl+X, then Ctrl+V | Move selected files |
| Ctrl+C / Ctrl+V | Copy / paste |
| Enter | Open selected item; accept the edit while renaming |
| F2 | Rename selected item |
| Delete | Move to Trash; delete the next character while editing text |
| Shift+Delete | Request immediate deletion; edit normally in a text field |
| Backspace | Navigate back; delete the previous character while editing text |

Finder file actions activate only when Karabiner-Elements detects a focused
non-text control. Filename, search, and other Finder text fields retain normal
editing behavior.

## Terminals

Supported terminal bundle IDs include Terminal, iTerm2, WezTerm, Warp, Alacritty, Kitty, Hyper, and Ghostty.

| Physical shortcut | Terminal behavior |
|---|---|
| Ctrl+A…Z | Raw Control sequence |
| Ctrl+Shift+C / V | Copy / paste |
| Ctrl+Shift+N / T / W | New window / new tab / close |

This preserves `Ctrl+C` interrupt behavior instead of turning it into Copy.

In the VS Code integrated terminal, `Ctrl+Space` sends Escape twice to the shell.

VS Code's integrated terminal shares an application identifier with its code
editor, so it is not included in the terminal application list. See the
[optional VS Code terminal keybindings](./troubleshooting.md#vs-code-integrated-terminal)
for a focus-specific workaround for Ctrl+C and Ctrl+Shift+C/V.

## Remote desktop and virtual machines

For listed Microsoft Windows App/Remote Desktop, Jump Desktop, Citrix, Parallels, VMware Fusion, and VirtualBox VM bundle IDs, Windows Keyboard for Mac reverses its local modifier swap before the client receives the keys:

| Physical key | Remote receives through the macOS client |
|---|---|
| Ctrl | Control |
| Windows key | Command (normally translated by the client to Windows/Super) |
| Alt | Option/Alt |

Local Windows-key, Alt, editing, screenshot, and security overrides are excluded in these apps.
