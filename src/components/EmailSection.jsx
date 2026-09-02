import React from 'react';
import PropTypes from 'prop-types';

function EmailSection({ employee }) {
  return (
    <div style={{ marginTop: '24px' }}>
      <p>
         Work Email:{' '}{employee.businessEmail || 'N/A'}
      </p>
      <p>
         Campus Email:{' '}  {employee.schoolEmail || 'N/A'}
      </p>
      <p>
        Personal Email:{' '} {employee.personalEmail || 'N/A'}
      </p>
      
    </div>
  );
}

EmailSection.propTypes = {
  employee: PropTypes.object.isRequired
};

export default EmailSection;