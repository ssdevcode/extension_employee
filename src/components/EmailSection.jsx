import React from 'react';
import PropTypes from 'prop-types';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';

/**
 * Displays employee email addresses and provides
 * a one-click copy-to-clipboard option for each email.
 */
function EmailSection({ employee }) {

  /**
   * Copies the selected email address to the user's clipboard.
   * Prevents execution if no email value exists.
   */
  const copyToClipboard = async (email) => {
    if (!email) return;

    
    try {
      await navigator.clipboard.writeText(email);
      console.log('Email copied:', email);
    } catch (error) {
      console.error('Failed to copy email:', error);
    }
  };

  /**
   * Shared styling for each email row.
   * Uses Flexbox to keep the label, email, and copy button aligned.
   */
  const rowStyle = {
    display: 'flex',
    alignItems: 'center',
    marginBottom: '12px'
  };

  /**
   * Fixed-width label ensures all email values line up vertically.
   */
  const labelStyle = {
    fontWeight: 'bold',
    minWidth: '120px'
  };

  /**
   * Allows email text to grow and wrap when necessary.
   * Prevents long email addresses from breaking the layout.
   */
  const emailStyle = {
    flex: 1,
    wordBreak: 'break-word'
  };

  /**
   * Reusable renderer for an email row.
   *
   * Example:
   * Work Email: test@school.edu [Copy]
   *
   * When no email exists:
   * Work Email: N/A
   */
  const renderEmailRow = (label, email) => (
    <div style={rowStyle}>
      {/* Email type label */}
      <span style={labelStyle}>{label}</span>

      {email ? (
        <>
          {/* Email value */}
          <span style={emailStyle}>{email}</span>

          {/* Copy-to-clipboard action */}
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

                  // Change icon color when user hovers
                  '&:hover': {
                    color: '#0066cc'
                  }
                }}
              />
            </IconButton>
          </Tooltip>
        </>
      ) : (
        // Display when an email address is unavailable
        <span style={emailStyle}>N/A</span>
      )}
    </div>
  );

  return (
    <div style={{ marginTop: '24px' }}>

      {/* Employee work/business email */}
      {renderEmailRow(
        'Work Email:',
        employee.businessEmail
      )}

      {/* Employee student/campus email */}
      {renderEmailRow(
        'Campus Email:',
        employee.schoolEmail
      )}

      {/* Employee personal email */}
      {renderEmailRow(
        'Personal Email:',
        employee.personalEmail
      )}

    </div>
  );
}

/**
 * Ensures the component receives an employee object.
 * React will generate a warning in development if omitted.
 */
EmailSection.propTypes = {
  employee: PropTypes.object.isRequired
};

export default EmailSection;