import React from 'react';
import PropTypes from 'prop-types';
import {
  BrowserRouter as Router,
  Routes,
  Route
} from 'react-router-dom';

import EmployeeDetailsPage from './EmployeeDetailsPage';

const RouterPage = (props) => (
  <Router basename={props.pageInfo.basePath}>
    <Routes>
      <Route
        path="/"
        element={<EmployeeDetailsPage />}
      />
    </Routes>
  </Router>
);

RouterPage.propTypes = {
  pageInfo: PropTypes.shape({
    basePath: PropTypes.string
  }).isRequired
};

export default RouterPage;

