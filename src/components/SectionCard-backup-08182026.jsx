import React from 'react';
import PropTypes from 'prop-types';

function SectionCard({ title, children }) {
  return (
      <div
        style={{
          backgroundColor: '#fff',
          border: '1px solid #195feb',
          borderRadius: '8px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
          padding: '16px',
          maxWidth: '400px',
          minHeight: '250px'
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