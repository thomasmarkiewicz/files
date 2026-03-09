import { Route, BrowserRouter, Routes } from 'react-router-dom';
import './App.css';
import { AppLayout } from './AppLayout';
import { lazy, Suspense } from 'react';
import { GlobalContextProvider } from './GlobalContextProvider';

const Files = lazy(() => import('./routes/files'));

function App() {
  return (
    <BrowserRouter>
      <GlobalContextProvider>
        <Suspense fallback={<div>Loading...</div>}>
          <Routes>
            <Route path="/" element={<AppLayout />}>
              <Route path="/Files" element={<Files />} />
            </Route>
          </Routes>
        </Suspense>
      </GlobalContextProvider>
    </BrowserRouter>
  );
}

export default App;
