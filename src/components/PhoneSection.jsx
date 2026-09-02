import React from 'react';
import PropTypes from 'prop-types';

function PhoneSection({ employee }) {
  const formatPhone = (phone) => {
    if (!phone) return 'N/A';

    const digits = phone.replace(/\D/g, '');

    if (digits.length === 10) {
      return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
    }

    return phone;
  };

  return (
    <div style={{ marginTop: '24px' }}>
     
      <p>
        Home Phone:{' '}{formatPhone(employee.homePhone)} 
      </p>       
      <p>
        Work Phone:{' '}{formatPhone(employee.businessPhone)}
      </p>
      <p>
        Cell Phone:{' '}{formatPhone(employee.mobilePhone)}
      </p>
    </div>
  );
}

PhoneSection.propTypes = {
  employee: PropTypes.object.isRequired
};

export default PhoneSection;