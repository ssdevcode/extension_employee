import React from 'react';
import PropTypes from 'prop-types';
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation
} from 'react-router-dom';

import EmployeeDetailsPage from './EmployeeDetailsPage';

const DebugRoute = () => {
  const location = useLocation();

  console.log('Current pathname:', location.pathname);
  console.log('Current route rendered');

  return <EmployeeDetailsPage />;
};

const RouterPage = ({ pageInfo }) => {
  console.log('ROUTER LOADED');
  console.log('Base Path:', pageInfo?.basePath);

  return (
    <BrowserRouter basename={pageInfo?.basePath}>
      <Routes>
        <Route
          path="*"
          element={<DebugRoute />}
        />
      </Routes>
    </BrowserRouter>
  );
};

RouterPage.propTypes = {
  pageInfo: PropTypes.shape({
    basePath: PropTypes.string
  })
};

export default RouterPage;