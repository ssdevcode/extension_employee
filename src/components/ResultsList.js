import React from 'react';
import { Grid, Typography } from '@mui/material';
import PersonCard from './PersonCard';
import PropTypes from 'prop-types';

export default function ResultsList({ results, onSelect }) {
  if (!results.length) {
    return <Typography>No results found</Typography>;
  }

  return (
    <Grid container spacing={3}>
      {results.map((p) => (
        <Grid item xs={12} sm={6} md={4} lg={3} key={p.id}>
          <PersonCard person={p} onClick={() => onSelect(p)} />
        </Grid>
      ))}
    </Grid>
  );
}

// ✅ Add this block
ResultsList.propTypes = {
  results: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    })
  ).isRequired,
  onSelect: PropTypes.func.isRequired,
};


