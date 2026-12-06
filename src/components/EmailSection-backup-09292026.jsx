import React from 'react';
import PropTypes from 'prop-types';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';

function EmailSection({ employee }) {
  const copyToClipboard = async (email) => {
    if (!email) return;

    try {
      await navigator.clipboard.writeText(email);
      console.log('Email copied:', email);
    } catch (error) {
      console.error('Failed to copy email:', error);
    }
  };

  const rowStyle = {
    display: 'flex',
    alignItems: 'center',
    marginBottom: '12px'
  };

  const labelStyle = {
    fontWeight: 'bold',
    minWidth: '120px'
  };

  const emailStyle = {
    flex: 1,
    wordBreak: 'break-word'
  };

  const renderEmailRow = (label, email) => (
    <div style={rowStyle}>
      <span style={labelStyle}>{label}</span>

      {email ? (
        <>
          <span style={emailStyle}>{email}</span>

          <Tooltip title="Copy email">
            <IconButton
              size="small"
              onClick={() => copyToClipboard(email)}
              aria-label={`Copy ${label}`}
            >
              <ContentCopyIcon
                fontSize="small"
                sx={{
                  color: '#666',
                  '&:hover': {
                    color: '#0066cc'
                  }
                }}
              />
            </IconButton>
          </Tooltip>
        </>
      ) : (
        <span style={emailStyle}>N/A</span>
      )}
    </div>
  );

  return (
    <div style={{ marginTop: '24px' }}>
      {renderEmailRow('Work Email:', employee.businessEmail)}

      {renderEmailRow('Campus Email:', employee.schoolEmail)}

      {renderEmailRow('Personal Email:', employee.personalEmail)}
    </div>
  );
}

EmailSection.propTypes = {
  employee: PropTypes.object.isRequired
};

export default EmailSection;
