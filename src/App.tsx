import { HashRouter, Route, Routes } from 'react-router-dom';
import { Toaster } from 'sonner';
import { Layout } from './components/Layout';
import { DataProvider } from './context/DataContext';
import { AdminPage } from './pages/AdminPage';
import { CulturePage } from './pages/CulturePage';
import { DestinationDetailPage } from './pages/DestinationDetailPage';
import { DestinationsPage } from './pages/DestinationsPage';
import { HomePage } from './pages/HomePage';
import { ReportPage } from './pages/ReportPage';
import { SawRecommenderPage } from './pages/SawRecommenderPage';
import { UmkmPage } from './pages/UmkmPage';

export function App() {
  return (
    <DataProvider>
      <HashRouter>
        <Toaster position="top-right" richColors closeButton />
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/rekomendasi" element={<SawRecommenderPage />} />
            <Route path="/destinasi" element={<DestinationsPage />} />
            <Route path="/destinasi/:slug" element={<DestinationDetailPage />} />
            <Route path="/budaya" element={<CulturePage />} />
            <Route path="/umkm" element={<UmkmPage />} />
            <Route path="/lapor" element={<ReportPage />} />
            <Route path="/admin" element={<AdminPage />} />
          </Route>
        </Routes>
      </HashRouter>
    </DataProvider>
  );
}

export default App;
