import React, {
  useState,
  useCallback,
  useRef
} from 'react';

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

import {
  useData,
  useCardInfo
} from '@ellucian/experience-extension-utils';

function ExtensionEmployeeCard() {
  const { authenticatedEthosFetch } = useData();
  const { cardId } = useCardInfo();

  const [searchValue, setSearchValue] = useState('');
  const searchRef = useRef('');

  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const searchEmployees = useCallback(async () => {
    if (loading) return;

    const value = searchRef.current.trim();

    console.log('Searching:', value);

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
        `ss-dc-bccc-search-employee-test?${params.toString()}`,
        {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json'
          }
        }
      );

      const employee = await response.json();

      console.log(
        'Employee Search Results:',
        JSON.stringify(employee, null, 2)
      );

      if (!employee || !employee.personId) {
        setError('No employees found.');
        return;
      }

      setResults([employee]);

    } catch (err) {
      console.error(err);
      setError('Search failed.');
    } finally {
      setLoading(false);
    }
  }, [
    cardId,
    authenticatedEthosFetch,
    loading
  ]);

  return (
    <div style={{ padding: '16px' }}>
      <Search
        id="employee-search"
        name="employeeSearch"
        placeholder="Search by Banner ID or Name"
        value={searchValue}
        onClick={(e) => {
          e.stopPropagation();
        }}
        onFocus={() => {
          console.log('Search box focused');
        }}
        onChange={(e) => {
          const value = e.target.value;

          searchRef.current = value;
          setSearchValue(value);
          setError('');
        }}
        onSearchInvoked={searchEmployees}
      />

      {loading && <CircularProgress />}

      {error && (
        <Typography color="error">
          {error}
        </Typography>
      )}

      {results.length > 0 && (
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>
                <strong>Banner ID</strong>
              </TableCell>
              <TableCell>
                <strong>First Name</strong>
              </TableCell>
              <TableCell>
                <strong>Last Name</strong>
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {results.map((person) => (
              <TableRow
                key={person.personId}
                hover
                onClick={() => {
                  sessionStorage.setItem(
                    'selectedEmployee',
                    JSON.stringify(person)
                  );

                  const pageLink =
                    document.querySelector(
                      'a[href*="EmployeeDetails"]'
                    );

                  if (pageLink) {
                    window.location.href =
                      pageLink.href;
                  } else {
                    console.error(
                      'No page link found'
                    );
                  }
                }}
              >
                <TableCell>
                  {person.bannerId || '-'}
                </TableCell>
                <TableCell>
                  {person.firstName || '-'}
                </TableCell>
                <TableCell>
                  {person.lastName || '-'}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </div>
  );
}

ExtensionEmployeeCard.propTypes = {
  classes: PropTypes.object
};

export default ExtensionEmployeeCard;