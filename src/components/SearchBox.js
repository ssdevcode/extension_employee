import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { TextField } from '@mui/material';

export default function SearchBox({ onSearch }) {
  const [input, setInput] = useState('');

  useEffect(() => {
    const delay = setTimeout(() => {
      if (input.length > 2) {
        onSearch(input);
      }
    }, 400);

    return () => clearTimeout(delay);
  }, [input, onSearch]);

  return (
    <TextField
      fullWidth
      label="Search name or ID"
      variant="outlined"
      value={input}
      onChange={(e) => setInput(e.target.value)}
    />
  );
}


// ✅ Add this block 05/31/2026 - PropTypes for type checking
SearchBox.propTypes = {
  onSearch: PropTypes.func.isRequired,
};

