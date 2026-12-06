import React from 'react';
import PropTypes from 'prop-types';

function AddressSection({ employee }) {
  return (
    <div style={{ marginTop: '24px' }}>
      
      <h5>Home Address</h5>

      <p>
        Street:{' '}
        {employee.homeAddressLines || 'N/A'}
      </p>

      <p>
        City:{' '}
        {employee.homeCity || 'N/A'}
      </p>

      <p>
        State:{' '}
        {employee.homeState || 'N/A'}
      </p>

      <p>
        Zip:{' '}
        {employee.homeZip || 'N/A'}
      </p>

      <h5>Business Address</h5>

      <p>
        Street:{' '}
        {employee.businessAddressLines || 'N/A'}
      </p>

      <p>
        City:{' '}
        {employee.businessCity || 'N/A'}
      </p>

      <p>
        State:{' '}
        {employee.businessState || 'N/A'}
      </p>

      <p>
        Zip:{' '}
        {employee.businessZip || 'N/A'}
      </p>
    </div>
  );
}

AddressSection.propTypes = {
  employee: PropTypes.object.isRequired
};

export default AddressSection;