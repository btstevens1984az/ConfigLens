# ConfigLens

**Side-by-side config diff viewer** — paste before/after configs (nginx, YAML, Ansible, INI) and get a line-by-line diff with add/remove highlighting.

Perfect for reviewing proposed nginx changes, Ansible playbook edits, or any text config before you merge the PR.

## Screenshots

| View | Preview |
|------|---------|
| Compare | ![Side-by-side config diff with sample nginx change](media/compare.png) |

![Config diff output](media/compare.png)

## What it does

| Feature | Purpose |
|---------|---------|
| **Dual editor** | Before (production) and After (proposed) panes |
| **Line diff** | LCS-based diff with green adds and red removes |
| **Stats** | Count of added, removed, and total lines |
| **Sample loader** | Built-in nginx example for demos |
| **Swap** | Flip before/after with one click |

## Run

No build step. Fully client-side — double-click `index.html` or use any local server.

### Linux

```bash
git clone <your-repo-url>
cd ConfigLens
python3 -m http.server 8080
```

Open http://localhost:8080

### Windows

```powershell
git clone <your-repo-url>
cd ConfigLens
python -m http.server 8080
```

Open http://localhost:8080

### macOS

```bash
git clone <your-repo-url>
cd ConfigLens
python3 -m http.server 8080
open http://localhost:8080
```

## Project structure

```
ConfigLens/
├── index.html
├── css/styles.css
├── js/app.js
├── media/
└── README.md
```

## License

MIT
