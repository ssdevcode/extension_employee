import React, { useState, useCallback } from 'react';
import PropTypes from 'prop-types';
import {
  CircularProgress,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
  Search
} from '@ellucian/react-design-system/core';
import { useData, useCardInfo } from '@ellucian/experience-extension-utils';
import { useNavigate } from 'react-router-dom';


function Home() {
  const { authenticatedEthosFetch } = useData();
  const { cardId } = useCardInfo();
  const navigate = useNavigate();

  console.log('******** HOME LOADED ********');
  console.log('navigate = ', navigate);
  console.log('Current URL:', window.location.href);

  const [searchValue, setSearchValue] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const searchEmployees = useCallback(async () => {
    if (loading) return;

    const value = searchValue.trim();

    if (!value) {
      setError('Please enter a search value.');
      return;
    }

    setResults([]);
    setError('');
    setLoading(true);

    try {
      let params;

      if (/^B\d+$/i.test(value)) {
        params = new URLSearchParams({
          bannerId: value.toUpperCase(),
          cardId
        });
      } else {
        const parts = value.split(/\s+/);

        if (parts.length === 2) {
          params = new URLSearchParams({
            firstName: parts[0],
            lastName: parts[1],
            cardId
          });
        } else if (parts.length === 1) {
          params = new URLSearchParams({
            lastName: parts[0],
            cardId
          });
        } else {
          params = new URLSearchParams({
            firstName: parts[0],
            lastName: parts.slice(1).join(' '),
            cardId
          });
        }
      }

      const response = await authenticatedEthosFetch(
        `ss-dc-bccc-employee-search-test?${params}`,
        {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json'
          }
        }
      );

      const data = await response.json();

      console.log('API Response:', data);

      if (data?.[0]?.error) {
        setError(data[0].error);
        return;
      }

      if (!data || data.length === 0) {
        setError('No employees found.');
        return;
      }

      const now = new Date();

      const normalized = data
        .filter((person) => {
          if (!person.roles) return false;

          return person.roles.some((role) => {
            if (role.role?.toLowerCase() !== 'employee') {
              return false;
            }

            if (!role.endOn) {
              return true;
            }

            return new Date(role.endOn) > now;
          });
        })
        .map((person) => {
          const name = person.names?.[0] || {};

          const bannerCred = person.credentials?.find((cred) =>
            /^B\d+$/i.test(cred.value)
          );

          return {
            ...person,
            firstName: name.firstName || '',
            lastName: name.lastName || '',
            bannerId: bannerCred?.value || ''
          };
        });

      if (normalized.length === 0) {
        setError('No active employees found.');
        return;
      }

      const sorted = normalized.sort(
        (a, b) =>
          (a.lastName || '').localeCompare(
            b.lastName || '',
            undefined,
            { sensitivity: 'base' }
          ) ||
          (a.firstName || '').localeCompare(
            b.firstName || '',
            undefined,
            { sensitivity: 'base' }
          )
      );

      setResults(sorted);
    } catch (err) {
      console.error(err);
      setError('Search failed.');
    } finally {
      setLoading(false);
    }
  }, [searchValue, cardId, authenticatedEthosFetch, loading]);

  return (
    <div style={{ padding: '16px' }}>
      <div
        style={{
          padding: '16px',
          borderRadius: '12px',
          background: '#f9fafb',
          boxShadow: '0 2px 8px rgba(0,0,0,0.08)'
        }}
      >
        <Search
          id="employee-search"
          name="employeeSearch"
          placeholder="Search by Banner ID or Name"
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
          onSearchInvoked={searchEmployees}
          onClear={() => {
            setSearchValue('');
            setResults([]);
            setError('');
          }}
          inputProps={{ 'aria-label': 'Search employees' }}
          style={{ marginBottom: '16px' }}
        />
      </div>

      <div style={{ marginTop: '16px' }}>
        {loading && <CircularProgress />}

        {error && (
          <Typography
            color="error"
            style={{
              marginTop: '8px',
              fontWeight: '500'
            }}
          >
            {error}
          </Typography>
        )}
      </div>

      {results.length > 0 && (
        <Table
          style={{
            marginTop: '20px',
            borderRadius: '10px',
            overflow: 'hidden',
            boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
          }}
        >
          <TableHead style={{ background: '#f3f4f6' }}>
            <TableRow>
              <TableCell><strong>Banner ID</strong></TableCell>
              <TableCell><strong>First Name</strong></TableCell>
              <TableCell><strong>Last Name</strong></TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {results.map((person) => (
              <TableRow
                key={person.id}
                hover
                onClick={() =>
                  navigate(`/employee/${person.id}`, {
                    state: person
                  })
                }
                style={{
                  cursor: 'pointer',
                  transition: 'background 0.2s'
                }}
              >
                <TableCell>{person.bannerId || '-'}</TableCell>
                <TableCell>{person.firstName || '-'}</TableCell>
                <TableCell>{person.lastName || '-'}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </div>
  );
}

Home.propTypes = {
  classes: PropTypes.object
};

export default Home;