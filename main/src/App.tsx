import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import GlobalLayout from './GlobalLayout';

const ManagementApp = React.lazy(() => import('management/App'));
const SurveyApp = React.lazy(() => import('survey/App'));

// Main App
export default function App() {
  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={<GlobalLayout />}
        >
          <Route
            path="/management/*"
            element={<ManagementApp />}
          />
          <Route
            path="/survey/*"
            element={<SurveyApp />}
          />
        </Route>
      </Routes>
    </Router>
  );
}
