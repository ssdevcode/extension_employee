import React from 'react';
import PropTypes from 'prop-types';

function EducationSection({ employee }) {

  return (
    <div style={{ marginTop: '24px' }}>
     
      <p>
        Degree: {' '}{employee.degree || 'N/A'}
      </p>       
      <p>
        Graduation Date: {employee.graduatedOn}
      </p>

    </div>
  );
}

EducationSection.propTypes = {
  employee: PropTypes.object.isRequired
};

function EducationHistorySection({ employee }) {
  const formatDate = (date) => {
    if (!date) return 'N/A';

    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div style={{ marginTop: '24px' }}>
      {employee.educationHistory?.length > 0 ? (
        employee.educationHistory.map((education, index) => (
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
              <strong>Degree:</strong>{' '}
              {education.degree || 'N/A'}
            </p>

            <p>
              <strong>Major:</strong>{' '}
              {education.major || 'N/A'}
            </p>

            <p>
              <strong>Graduated:</strong>{' '}
              {formatDate(education.graduatedOn)}
            </p>
          </div>
        ))
      ) : (
        <p>No education history available.</p>
      )}
    </div>
  );
}

EducationHistorySection.propTypes = {
  employee: PropTypes.object.isRequired
};

export default EducationHistorySection;