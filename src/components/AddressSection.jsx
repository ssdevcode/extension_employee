import React from 'react';
import PropTypes from 'prop-types';

function AddressSection({ employee }) {
  const addressBoxStyle = {
    border: '1px solid #ccc',
    borderRadius: '8px',
    padding: '16px',
    marginBottom: '16px',
    backgroundColor: '#f9f9f9'
  };

  return (
    <div style={{ marginTop: '24px' }}>
      {/* Home Address */}
      <div style={addressBoxStyle}>
        <h5>Home Address</h5>

        <p>
          <strong>Street:</strong> {employee.homeAddressLines || 'N/A'}
        </p>

        <p>
          <strong>City:</strong> {employee.homeCity || 'N/A'}
        </p>

        <p>
          <strong>State:</strong> {employee.homeState || 'N/A'}
        </p>

        <p>
          <strong>Zip:</strong> {employee.homeZip || 'N/A'}
        </p>
      </div>

      {/* Business Address */}
      <div style={addressBoxStyle}>
        <h5>Business Address</h5>

        <p>
          <strong>Street:</strong> {employee.businessAddressLines || 'N/A'}
        </p>

        <p>
          <strong>City:</strong> {employee.businessCity || 'N/A'}
        </p>

        <p>
          <strong>State:</strong> {employee.businessState || 'N/A'}
        </p>

        <p>
          <strong>Zip:</strong> {employee.businessZip || 'N/A'}
        </p>
      </div>
    </div>
  );
}

AddressSection.propTypes = {
  employee: PropTypes.object.isRequired
};

export default AddressSection;