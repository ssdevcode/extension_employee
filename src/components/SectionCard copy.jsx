import React from 'react';
import PropTypes from 'prop-types';

function SectionCard({ title, children }) {
  return (
    <div
    style={{
      width: '400px',
      border: '1px solid #ddd',
      borderRadius: '4px',
      padding: '16px',
      marginBottom: '16px'
    }}
    >
      <h4
        style={{
          marginTop: 0,
          marginBottom: '12px'
        }}
      >
        {title}
      </h4>

      {children}
    </div>
  );
}

SectionCard.propTypes = {
  title: PropTypes.string.isRequired,
  children: PropTypes.node.isRequired
};

export default SectionCard;