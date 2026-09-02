import React from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route
} from 'react-router-dom';

import Home from './Home';
import EmployeeDetailsPage from './EmployeeDetailsPage';

const RouterPage = (props) => (
  <Router basename={props.pageInfo.basePath}>
    <Routes>
      <Route
        path="/"
        element={<Home {...props} />}
      />

      <Route
        path="/employee/:id"
        element={<EmployeeDetailsPage />}
      />
    </Routes>
  </Router>
);