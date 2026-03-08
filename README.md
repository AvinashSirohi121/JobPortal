# 📋 Hacker News Jobs Board

A production-grade, enterprise-level Jobs Board built with **React** that pulls real-time job listings from the [Hacker News Firebase API](https://github.com/HackerNews/API). Designed for performance, scalability, and a polished dark-themed UI.

---

## 🚀 Live Features

| Feature | Details |
|---|---|
| 🔄 Paginated Loading | Loads 6 jobs per batch using `Promise.allSettled` for resilient parallel fetching |
| 📌 Sticky Header | Brand + Load More button always visible while scrolling |
| ⏳ Full-screen Loader | Blurred overlay spinner shown during every fetch |
| 🎯 Auto-scroll | Automatically scrolls to the first newly loaded job after each batch |
| 👁️ Visited Job Tracking | Visited jobs are visually dimmed and persist via `localStorage` |
| 🚫 No More Jobs Tooltip | Button disables with a hover tooltip when all listings are exhausted |
| ⚠️ Error Handling | User-friendly error messages on network/API failure |

---

## 🛠️ Tech Stack

- **React** (Hooks — `useState`, `useEffect`, `useRef`, `useCallback`)
- **Native Fetch API** (no axios dependency)
- **Hacker News Firebase REST API**
- **localStorage** for visited job persistence
- **Inline styles + CSS keyframes** (zero external CSS dependency)

---

## 📁 Project Structure

```
src/
├── components/
│   └── HackerNewsJobs.jsx   # Main component (self-contained)
├── App.jsx
└── main.jsx
```

> The entire Jobs Board lives in a **single self-contained component file** — no external UI libraries required.

---

## ⚙️ Getting Started

### Prerequisites

- Node.js `>= 16`
- npm or yarn

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/your-username/hn-jobs-board.git
cd hn-jobs-board

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

### Usage

Drop `HackerNewsJobs.jsx` into your components folder and import it:

```jsx
import LandingPage from "./components/HackerNewsJobs";

function App() {
  return <LandingPage />;
}
```

---

## 🔌 API Reference

This project uses the public [Hacker News Firebase API](https://hacker-news.firebaseio.com) — no API key required.

| Endpoint | Description |
|---|---|
| `GET /v0/jobstories.json` | Returns an array of all current job post IDs |
| `GET /v0/item/{id}.json` | Returns details for a specific job post |

---

## 🏗️ Architecture & Scalability

The codebase is structured to scale cleanly:

- **Pure utility functions** (`fetchJSON`, `formatDate`, `getVisited`, `saveVisited`) are defined outside React components — stateless, testable, and reusable.
- **`useCallback`** memoizes the `loadJobs` and `handleVisit` handlers to avoid unnecessary re-renders.
- **`Promise.allSettled`** ensures a single failed job fetch never breaks the entire batch.
- **`localStorage`** persistence means visited job state survives page refreshes without any backend.
- The `LIMIT` and `BASE_URL` constants are centralized at the top — easy to change in one place.
- Sub-components (`Loader`, `JobCard`, `TooltipButton`) are split for single-responsibility and independent testability.

---

## 🎨 UI & Design Decisions

- **Dark enterprise theme** — Deep navy/charcoal background (`#0c0c14`) with HN-orange (`#ff6600`) accents
- **Georgia serif** for job titles; **monospace** for metadata — editorial feel with technical precision
- **Sticky header** — `position: sticky; top: 0` keeps navigation always accessible
- **Card hover effects** — subtle lift (`translateY`) and border highlight on hover
- **Visited state** — opacity reduction + muted title color + "✓ Viewed" badge for clear visual distinction
- **Fade + slide-in animation** on newly loaded cards via CSS `@keyframes`

---

## ♿ Accessibility

- All job links open in a new tab with `rel="noopener noreferrer"`
- Disabled button states are handled via both `disabled` attribute and visual styling
- Error and empty states are clearly communicated in the UI

---

## 📦 Dependencies

```json
{
  "dependencies": {
    "react": "^18.x",
    "react-dom": "^18.x"
  }
}
```

> **No axios. No UI libraries. No CSS frameworks.** Pure React + Fetch API.

---

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m 'Add your feature'`
4. Push to the branch: `git push origin feature/your-feature`
5. Open a Pull Request

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgements

- [Hacker News](https://news.ycombinator.com/) for the free public API
- [Firebase](https://firebase.google.com/) for hosting the HN data

---

> Built with ❤️ using React and the Hacker News API.
