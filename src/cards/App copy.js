import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';

import ExtensionEmployeeCard from './ExtensionEmployeeCard';
import EmployeeDetailsPage from './EmployeeDetailsPage';

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<ExtensionEmployeeCard />} />
        <Route path="/employee/:id" element={<EmployeeDetailsPage />} />
      </Routes>
    </HashRouter>
  );
}

export default App;
