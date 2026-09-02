import React from 'react';
import PropTypes from 'prop-types';

import EmailSection from '../components/EmailSection';
import PhoneSection from '../components/PhoneSection';
import AddressSection from '../components/AddressSection';
import SectionCard from '../components/SectionCard';

function EmployeeDetailsPage({
  employee,
  onBack
}) {
  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';

    return new Date(dateString).toLocaleDateString();
  };

  return (
    <div
      style={{
        padding: '24px',
        backgroundColor: '#fff',
        minHeight: '100vh'
      }}
    >
      <button
        onClick={onBack}
        style={{
          marginBottom: '16px'
        }}
      >
        Back to Search
      </button>

      <h3>Employee Details</h3>

      <SectionCard title="Personal Information">
        <p>
          <strong>Banner ID:</strong>{' '}
          {employee.bannerId || 'N/A'}
        </p>

        <p>
          <strong>Name:</strong>{' '}
          {employee.firstName || ''} {employee.lastName || ''}
        </p>

        <p>
          <strong>Birthdate:</strong>{' '}
          {formatDate(employee.birthDate)}
        </p>

        <p>
          <strong>Gender:</strong>{' '}
          {employee.gender || 'N/A'}
        </p>
      </SectionCard>
      
      /* The following code renders the EmailSection component, passing the employee object as a prop.
          The EmailSection component displays the employee's work, campus, and personal email addresses.
          If any of the email addresses are not available, it displays 'N/A' instead.
      */

      <SectionCard title="Email Information">
        <EmailSection employee={employee} />
      </SectionCard>

     /* The following code renders the PhoneSection component, passing the employee object as a prop.
        The PhoneSection component displays the employee's phone information.
        If any of the phone numbers are not available, it displays 'N/A' instead.
      */

      <SectionCard title="Phone Information">
        <PhoneSection employee={employee} />
      </SectionCard>

      /* The following code renders the AddressSection component, passing the employee object as a prop.
         The AddressSection component displays the employee's address information.
         If any of the address fields are not available, it displays 'N/A' instead.
      */

      <SectionCard title="Address Information">
        <AddressSection employee={employee} />
      </SectionCard>

      <SectionCard title="Roles">
        <p>
         {employee.roles?.length
            ? employee.roles.join(', ')
            : 'N/A'}
        </p>
      </SectionCard>
    </div>
  );
}

EmployeeDetailsPage.propTypes = {
  employee: PropTypes.object.isRequired,
  onBack: PropTypes.func.isRequired
};

export default EmployeeDetailsPage;