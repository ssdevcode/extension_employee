import React from 'react';
import {
  BrowserRouter,
  Routes,
  Route
} from 'react-router-dom';

import ExtensionEmployeeCard from './ExtensionEmployeeCard';
import EmployeeDetailsPage from '../page/EmployeeDetailsPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={<ExtensionEmployeeCard />}
        />
        <Route
          path="/employee/:id"
          element={<EmployeeDetailsPage />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;