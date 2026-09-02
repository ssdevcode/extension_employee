import React from 'react';
import PropTypes from 'prop-types';

function EmergencyContactSection({ employee }) {
  const formatPhone = (area, number) => {
    if (!area || !number) return 'N/A';

    return `(${area}) ${number.slice(0, 3)}-${number.slice(3)}`;
  };

  return (
    <div style={{ marginTop: '24px' }}>
     {/* <h5>Emergency Contacts</h5> */}

      {employee.emergencyContacts?.length > 0 ? (
        employee.emergencyContacts.map((contact, index) => (
          <div
            key={index}
            style={{
              marginBottom: '16px',
              padding: '12px',
              border: '1px solid #ddd',
              borderRadius: '4px'
            }}
          >
            <p>
              <strong>Name:</strong> {contact.firstName} {contact.lastName}
            </p>

            <p>
              <strong>Relationship:</strong>{' '}
              {contact.reltDescription || 'N/A'}
            </p>

            <p>
              <strong>Phone:</strong>{' '}
              {formatPhone(contact.phoneArea, contact.phoneNumber)}
            </p>
          </div>
        ))
      ) : (
        <p>No emergency contacts available.</p>
      )}
    </div>
  );
}

EmergencyContactSection.propTypes = {
  employee: PropTypes.shape({
    emergencyContacts: PropTypes.arrayOf(
      PropTypes.shape({
        firstName: PropTypes.string,
        lastName: PropTypes.string,
        reltDescription: PropTypes.string,
        phoneArea: PropTypes.string,
        phoneNumber: PropTypes.string
      })
    )
  }).isRequired
};

export default EmergencyContactSection;