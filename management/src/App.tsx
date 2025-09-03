import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Layout from './shared/ui/Layout';

const UserProfilePage = React.lazy(() => import('./pages/user-profile/UserProfilePage'));
const ReportPage = React.lazy(() => import('./pages/report/ReportPage'));
const NoticePage = React.lazy(() => import('./pages/notice/NoticePage'));
const AlbumPage = React.lazy(() => import('./pages/album/AlbumPage'));

export default function App() {
  return (
    <Router basename="/management">
      <Routes>
        <Route
          path="/"
          element={<Layout />}
        >
          <Route
            path="profile"
            element={<UserProfilePage />}
          />
          <Route
            path="report"
            element={<ReportPage />}
          />
          <Route
            path="notice"
            element={<NoticePage />}
          />
          <Route
            path="album"
            element={<AlbumPage />}
          />
        </Route>
      </Routes>
    </Router>
  );
}
