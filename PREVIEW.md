# How to preview the app

## Option 1: Cursor Simple Browser (recommended)

1. **Start the server** (pick one):
   - **Dev server:** Run the task **"Start dev server"**: `Terminal` → `Run Task...` → **Start dev server**
   - **Preview server (more reliable):** Run **"Start preview (build + serve)"** or in terminal: `npm run preview`
2. Wait until you see **"Ready"** or **"✓ Ready in …ms"** in the terminal.
3. **Open the app in Cursor:**
   - `Cmd+Shift+P` (Mac) or `Ctrl+Shift+P` (Windows/Linux)
   - Type **"Simple Browser: Show"** and select it
   - Enter: **`http://localhost:3000`**
4. The app opens in Cursor’s built-in browser.

## Option 2: External browser

1. Start the server: `npm run dev` or `npm run preview` in the terminal.
2. Open **http://localhost:3000** (or **http://127.0.0.1:3000**) in Chrome, Safari, Firefox, etc.

## If you get 404 or “can’t preview”

- **Use the preview server:** `npm run preview` builds and serves the app without file watching, so it’s more reliable when the dev server has issues (e.g. “too many open files”).
- **Restart the server:** Stop the terminal process (trash icon), then run **Start dev server** or `npm run dev` again.
- **Clear cache and rebuild:**  
  `rm -rf .next && npm run build && npm run start`  
  Then open http://localhost:3000.

## Quick reference

| Command           | What it does                    |
|------------------|----------------------------------|
| `npm run dev`    | Dev server (hot reload)         |
| `npm run preview`| Build + production server       |
| `npm run start`  | Serve existing build (run after `npm run build`) |

**Preview URL:** http://localhost:3000 or http://127.0.0.1:3000
