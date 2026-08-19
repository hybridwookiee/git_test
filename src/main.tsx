import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { AppHeader } from "./components/AppHeader";
import "./index.css";
import { ClubStationPage } from "./pages/ClubStationPage";
import { CreateClubPage } from "./pages/CreateClubPage";
import { DiscoverPage } from "./pages/DiscoverPage";
import { HomePage } from "./pages/HomePage";
import { ListenPage } from "./pages/ListenPage";
import { StudioPage } from "./pages/StudioPage";

function App() {
  return (
    <div className="min-h-screen">
      <AppHeader />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/clubs" element={<DiscoverPage />} />
          <Route path="/clubs/:slug" element={<ClubStationPage />} />
          <Route path="/clubs/:slug/listen" element={<ListenPage />} />
          <Route path="/clubs/:slug/studio" element={<StudioPage />} />
          <Route path="/create" element={<CreateClubPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  );
}

function NotFound() {
  return (
    <div className="px-4 py-24 text-center">
      <h1 className="display text-6xl">404</h1>
      <p className="mt-2 text-mist/70">That frequency is empty.</p>
    </div>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
