import React from 'react';
import PropTypes from 'prop-types';

function EmailSection({ employee }) {
  const copyToClipboard = (email) => {
    if (email) {
      navigator.clipboard.writeText(email);
    }
  };

  const linkButtonStyle = {
    background: 'none',
    border: 'none',
    padding: 0,
    color: '#0066cc',
    textDecoration: 'underline',
    cursor: 'pointer',
    fontSize: 'inherit'
  };

  return (
    <div style={{ marginTop: '24px' }}>
      <p>
        <strong>Work Email:</strong>{' '}
        {employee.businessEmail ? (
          <button
            type="button"
            style={linkButtonStyle}
            onClick={() => copyToClipboard(employee.businessEmail)}
          >
            {employee.businessEmail}
          </button>
        ) : (
          'N/A'
        )}
      </p>

      <p>
        <strong>Campus Email:</strong>{' '}
        {employee.schoolEmail ? (
          <button
            type="button"
            style={linkButtonStyle}
            onClick={() => copyToClipboard(employee.schoolEmail)}
          >
            {employee.schoolEmail}
          </button>
        ) : (
          'N/A'
        )}
      </p>

      <p>
        <strong>Personal Email:</strong>{' '}
        {employee.personalEmail ? (
          <button
            type="button"
            style={linkButtonStyle}
            onClick={() => copyToClipboard(employee.personalEmail)}
          >
            {employee.personalEmail}
          </button>
        ) : (
          'N/A'
        )}
      </p>
    </div>
  );
}

EmailSection.propTypes = {
  employee: PropTypes.object.isRequired
};

export default EmailSection;