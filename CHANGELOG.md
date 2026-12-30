# Changelog

## 1.22.0 — 2026-12-30
- Knowunity design: **its own app icon with Pavi**, the new mascot of the Studio AI (a round blue glow ball with big eyes,
  a waving arm and a star on its antenna) on the lilac tile, with the app's letters as a white badge — in the Dock /
  taskbar; in the window Pavi peeks out of the big logo tile (applogo.js, the same in every app).
- The AI is called **Pavi** everywhere: "Send to Agent Studio" now asks for a task for Pavi (agentlink.js).

## 1.21.0 — 2026-12-12
- New: **the layouts are now really built differently**, not just other corners: **Modern** has one bar for menu and
  options and the tools as a dock below the work area; **CLI** puts the menu as a status line at the bottom (like tmux)
  and starts the options bar with a prompt; **Focus** has one slim bar and the tool rail waits at the left edge until you
  point at it; **Mirrored** has the options bar below the work area; **Proton** shows the menus as a list in a sidebar on
  the left, with the big action button on top. **Custom** combines all of it (menu bar top / bottom / sidebar / pill, one
  or two bars, options bar top / bottom, tool rail left / right / bottom / floating, corners „Pill“). The previews in the
  layout picker show the new structure.
- New: **Knowunity** theme and layout, in the style of the Knowunity app: dark night blue with its lilac accent (dark
  letters on lilac), pill buttons standing on a ledge, the menus as a floating pill tab bar at the bottom, the work area
  and panels as big rounded cards, heavy headings. The app logo follows the theme.

## 1.20.1 — 2026-11-30
- Fixed: with many open tabs the right panel / dock no longer gets pushed out of the window (layouts with the panels beside the work area, e.g. Focus, Proton, Custom).

## 1.20.0 — 2026-11-17
- New: theme **Proton** — dark violet-grey with a violet accent, and the app logo in the violet fade of the Proton apps (menu bar, start page, Dock / taskbar).
- New: layout **Proton** — one calm frame: menu, tool bar, rail and side panels share the frame color without lines, the panels sit on the left, the work area is a rounded sheet inside the frame; roomy, no status bar. Works with every theme.

## 1.19.0 — 2026-11-14
- New: the app logo follows the theme — the logo in the menu bar, the big tile on the start page and, while the app runs, the icon in the Dock (macOS) and the taskbar / window icon (Windows, Linux). CLI themes: black with the accent color and an edge in it; High contrast: black and white with a yellow edge; Graphite: gray with the logo in the app's color; GitHub and Sand: a light card; GitHub Dark, Midnight and Dusk: tinted with the theme; Light and Rosé: the light tile. Dark keeps the usual icon.

## 1.18.0 — 2026-11-05
- New: four more CLI themes with other accent colors — CLI Amber, CLI Cyan, CLI Magenta and CLI White (black, monospace, square, like CLI (Terminal), just not green). Choose them like the other themes (Settings → Appearance or Settings menu → Theme).

## 1.17.0 — 2026-11-05
- New: six themes — Midnight (navy, blue), Dusk (plum, violet), Graphite (neutral gray, orange), High contrast (black, white, yellow — easy to read), Sand (warm beige, terracotta) and Rosé (soft pink, raspberry).
- New: two layouts — **Focus** (roomy, no status bar, bars and panels without lines, the tool rail fades until you point at it) and **Mirrored** (panels on the left, tool rail on the right). Choose them in Settings → Appearance (the themes also in the Settings menu).

## 1.16.0 — 2026-11-05
- New: CLI theme and CLI layout. Theme "CLI (Terminal)": black, phosphor green, monospace, square corners. Layout "CLI": monospace font, compact, square and flat (no shadows) — goes with every theme. Choose them in Settings → Appearance (the theme also in the Settings menu). The layout "Custom" also gets the new option Font → Monospace.

## 1.15.0 — 2026-11-05
- New: own theme and layout for this app. Settings → Appearance → "Only for this app": the theme and layout you choose here stay with PDF Studio; "Like Studio Hub" (default) keeps it looking like all Studio apps. Also settable in Studio Hub 1.13 → Theme per app.

## 1.14.1 — 2026-11-03
- Fix (macOS): the app no longer asks again and again for access to your Documents folder (or Desktop, Downloads). The app is now signed as a whole, so macOS can remember your answer. After an update, macOS may ask once more.

## 1.14.0 — 2026-11-03
- New: MCP server. Started with `--mcp`, PDF Studio opens no window and lets Claude, ChatGPT and other MCP clients use it: `pdf_info`, `pdf_text`, `pdf_extract_pages`, `pdf_merge`. The originals stay untouched; a result is a new file (an existing one is only replaced with `overwrite`). Setup: see README → MCP.

## 1.13.0 — 2026-10-30
- New: Layouts, next to the themes (Settings → Appearance; shared by all Studio apps, any layout goes with any theme). **Adobe** is the look so far; **Modern** has rounded, floating panels and more room; **Custom** is yours: panels and tool rail left or right, density, corners, floating panels, status bar.

## 1.12.0 — 2026-10-24
- New: Send to Agent Studio (File menu, Ctrl+Shift+A, or right-click on a page): the PDF (and the selected text) with a
  task for Claude — Summarize, Make a quiz, Study sheet (each as a new Markdown file next to the PDF), Ask a question, or
  your own task. The answer and the new files come back as a card at the bottom right; Open shows them in the program
  your system uses for them. Needs Agent Studio 0.8 or later.

## 1.11.1 — 2026-10-18
- Fixed: in a form, text typed into a field was only taken over when you left the field. Saving right after typing (Ctrl+S or the Save button) left the last field empty in the file, and typing alone didn't count as a change, so closing didn't ask. Text is now taken over as you type, one undo step per field.

## 1.11.0 — 2026-10-18
- New: Recognize Text (OCR) — Tools menu, Ctrl+Shift+T, page panel or right-click. Scanned pages are pictures; text recognition reads them (German, English or both) so you can search, select, copy and highlight the text, and the saved PDF is searchable in every other reader too (the text is written in invisibly over the scan). Choose all pages without text, the current page, the selected pages or all pages; a progress card shows each page, Esc stops. Undo removes it; Tools → Remove Recognized Text takes it off a page. Runs on your computer with the bundled Tesseract engine — nothing is uploaded or downloaded. Opening a PDF without any text suggests it.
- Fixed: text in PDFs couldn't be selected with the mouse on Windows, so Copy (Ctrl+C) copied nothing. Dragging over text selects it again.

## 1.10.1 — 2026-10-15
- App icon with a picture of what the app does, like Slides and Plan Studio; the window and taskbar icon is now the same picture.

## 1.10.0 — 2026-10-15
- New: Fill in PDF forms. Text fields, check boxes, radio buttons and lists of the opened PDF become real inputs on the page (with the select or hand tool); a note tells you when a PDF has a form. Saving writes the values into the form fields (Rust: pdfbuild.rs fill_form) — with a fresh appearance for text fields, so every PDF reader shows them. Undo works for form entries too.
- New: Signature tool (S, Tools → Signature). Draw your signature once (Tools → Draw Signature…, kept on this PC only), then click on a page to place it; it is saved into the PDF like pen strokes and the eraser removes it as one.
- Shared with all Studio apps (shared.rs / shared.js): theme and language follow the other apps and Studio Hub (also when you switch windows), and file dialogs open in the work folder chosen in Studio Hub.

## 1.9.1 — 2026-10-11
- Fixed: a note or text that was still being typed was left out when you saved (Save button or Ctrl+S), printed or exported, and was lost without a question when the tab or window was closed. It is now finished and kept first, like pressing Enter.

## 1.9.0 — 2026-10-11
- New: Insert Blank Pages (Pages menu, Ctrl+Shift+N, page panel, right-click on a thumbnail). Choose the size (like the current page, A4, A5, A3, Letter or Legal), portrait or landscape, how many pages and where they go (after or before the current page, at the beginning or the end). The pages can be written and drawn on like any other page; undo removes them. The dialog remembers your last choice.

## 1.8.0 — 2026-10-11
- New: highlight the text that is already in a PDF. With the highlight tool (M), a drag that starts on text follows the letters and lines like a text selection and highlights exactly that text; a drag beside the text still draws a box (the cursor shows which). With the select tool, select text and press M, Ctrl+Shift+H or right-click → Highlight Selected Text. The highlight is saved into the PDF; it can be erased and undone as one piece.

## 1.7.0 — 2026-10-11
- New: Text tool (T). Click on a page and type: the text is written into the PDF itself in Helvetica, Times or Courier, with size, bold and color from the options bar. Enter finishes, Shift+Enter starts a new line, Escape cancels. Click a text to edit it, drag it to move it; undo works for all of it. The saved file shows the text exactly where it was on screen.
- The note tool moved to the key N.

## 1.6.0 — 2026-10-11
- Loading information while a PDF opens: a card with the file name, the current step (reading the file, opening the PDF, loading pages, preparing) and a real progress bar — megabytes read and pages loaded (e.g. 37 / 120). It only appears when opening takes a moment.

## 1.5.0 — 2026-10-11
- New: Settings → Shortcuts. Every menu command can get its own key: click it and press the new combination (with Ctrl or Alt, or a function key); Backspace removes a shortcut, ↺ or “Reset all” brings the defaults back. A key that another command used is moved (you get a note); system keys like Copy stay fixed. Menus, tooltips and Help → Keyboard Shortcuts show your keys.

## 1.4.0 — 2026-10-11
- New: Auto-hide bars (View menu, or Settings → General). The menu bar, toolbar, tool rail and status bar leave the window and slide in when the mouse touches their edge; they stay while a menu is open or you type in them. Alt alone shows the top bars (Escape or a click elsewhere hides them).

## 1.3.0 — 2026-10-11
- Spelling & grammar check while typing a note, German and English, entirely on your PC: misspelled words get a red wavy underline, grammar hints a blue one. Right-click for suggestions, “Add to dictionary” (a personal dictionary shared by all Studio apps) or “Ignore”.
- Settings → Viewer → Spelling & grammar: Automatic (German + English), German, English or Off.
- Fixed: right-clicking in a note being typed closed it (the context menu took the focus).
- The portable .zip now includes the dictionaries (separate files with their own licenses, see dictionaries/README.md); the bare portable .exe has no spell check.

## 1.2.3 — 2026-10-11
- Fixed: PDFs protected only by an owner password (they open without asking) are now shown as protected in the Properties panel.
- Password-protected PDFs: properties and bookmarks are read with the password you entered.

## 1.2.2 — 2026-10-11
- Document properties (version, encryption, title, author, subject, creator, producer, dates) and bookmarks are now read by the Rust core. Bookmarks keep working for links by name, nested bookmarks and web links.

## 1.2.1 — 2026-10-11
- The English and German texts are now language files (src-tauri/i18n) delivered by the app's Rust core instead of being part of the JavaScript.

## 1.2.0 — 2026-10-10
- Saving is now done by the app's Rust core: page order, rotation, pages from other PDFs and your highlights, ink and notes are written into the file there (much faster — a 15-page document builds in a few milliseconds).
- PDFs that only carry an owner password (e.g. "printing not allowed") can now be saved with your changes; files that need a password to open keep their protection and aren't re-saved without it.
- Notes keep umlauts and special characters like € when saved.
- About 500 KB less JavaScript (the pdf-lib library is no longer needed).
## 1.1.5 — 2026-10-10
- Icon fades swapped: dark themes now show the dark fade and light themes the light fade — in the menu bar, on the start screen and in the taskbar.

## 1.1.4 — 2026-10-10
- The app icon follows the theme: a light fade in dark themes, a dark fade in light themes — in the menu bar, on the start screen and in the window/taskbar icon.
- All Studio icons now have exactly the same rounded corners.

## 1.1.3 — 2026-10-10
- New app icon with a dark-to-bright red fade, matching the Studio family look (also in the title bar and start screen).

## 1.1.2 — 2026-10-10
- Right-click an annotation to delete it — now also with the normal select tool.

## 1.1.1 — 2026-10-10
- The Windows taskbar and Alt+Tab now show the open document's name.

## 1.1.0 — 2026-10-10
- Right-click opens native Windows menus for pages, thumbnails and tabs.
- Browser shortcuts (reload, back, print preview) are switched off.

## 1.0.0 — 2026-10-10
- First release: view, search, bookmarks, thumbnails, dark reading mode.
- Reorder, rotate, delete, insert (merge) and extract pages.
- Highlighter, pen, text notes and eraser with undo; export pages as PNG; print.
- English and German, themes Dark, Light, GitHub and GitHub Dark.