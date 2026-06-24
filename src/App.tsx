import { Navigate, Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout";
import { CompareDashboard } from "./pages/CompareDashboard";
import { Dashboard } from "./pages/Dashboard";
import { DataLibrary } from "./pages/DataLibrary";
import { ExperimentDetail } from "./pages/ExperimentDetail";
import { FilePreviewPage } from "./pages/FilePreviewPage";
import { SearchPage } from "./pages/SearchPage";
import { TemplatesPage } from "./pages/TemplatesPage";
import { UploadPage } from "./pages/UploadPage";
import { ResearchGroupPage } from "./pages/ResearchGroupPage";
import { ProfilePage } from "./pages/ProfilePage";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="/experiment/:id" element={<ExperimentDetail />} />
        <Route path="/data-library" element={<DataLibrary />} />
        <Route path="/file/:id" element={<FilePreviewPage />} />
        <Route path="/compare" element={<CompareDashboard />} />
        <Route path="/upload" element={<UploadPage />} />
        <Route path="/templates" element={<TemplatesPage />} />
        <Route path="/research-group" element={<ResearchGroupPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
