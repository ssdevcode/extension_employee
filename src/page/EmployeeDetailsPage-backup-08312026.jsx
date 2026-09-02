import React from 'react';

const EmployeeDetailsPage = () => {
  console.log('EmployeeDetailsPage loaded');

  const employee = JSON.parse(
    sessionStorage.getItem('selectedEmployee')
  );

  console.log('Employee from session:', employee);

  if (!employee) {
    return (
      <div>
        No employee selected.
      </div>
    );
  }

  return (
    <div>
      <h1>Employee Details</h1>

      <p>
        <strong>Banner ID:</strong>
        {' '}
        {employee.bannerId}
      </p>

      <p>
        <strong>Name:</strong>
        {' '}
        {employee.fullName}
      </p>

      <p>
        <strong>Email:</strong>
        {' '}
        {employee.businessEmail}
      </p>

      <p>
        <strong>Phone:</strong>
        {' '}
        {employee.businessPhone}
      </p>
    </div>
  );
};

export default EmployeeDetailsPage;