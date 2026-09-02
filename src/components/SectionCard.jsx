import React from 'react';
import PropTypes from 'prop-types';

function SectionCard({ title, children }) {
  return (
    <div
      style={{
        backgroundColor: '#fff',
        border: '1px solid #d9d9d9',
        borderRadius: '4px',
        boxShadow: '0 1px 4px rgba(0,0,0,0.15)',
        padding: '24px',
        boxSizing: 'border-box'
      }}
    >
      <h2
        style={{
          margin: '0 0 24px',
          fontSize: '1.25rem',
          fontWeight: '600',
          color: '#0a0101e7'
        }}
      >
        {title}
      </h2>

      {children}
    </div>
  );
}

SectionCard.propTypes = {
  title: PropTypes.string.isRequired,
  children: PropTypes.node.isRequired
};

export default SectionCard;
