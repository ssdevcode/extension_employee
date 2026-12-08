// 10/29/2026 using a search button to find the employee and then clicking on the employee card to view their details. 
// The employee card should display the employee's name, position, and contact information.

import React, {
  useState,
  useCallback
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
  Search,
  Button
} from '@ellucian/react-design-system/core';

import {
  useData,
  useCardInfo
} from '@ellucian/experience-extension-utils';

function ExtensionEmployeeCard() {
  const { authenticatedEthosFetch } = useData();
  const { cardId } = useCardInfo();

  const [searchValue, setSearchValue] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [searchPerformed, setSearchPerformed] = useState(false);

  const searchEmployees = useCallback(async () => {
    sessionStorage.removeItem('selectedEmployee');

    if (loading) {
      return;
    }

    // Trim the search value to remove leading/trailing whitespace
    // and prevent empty searches4
    const value = searchValue.trim();

    console.log('Searching:', value);
    
    //
    if (!value) {
      setSearchPerformed(true);
      setResults([]);
      setError('Please enter a search value.');
      return;
    }

    // Prevent partial Banner IDs
    if (
      /^B/i.test(value) &&
      !/^B\d+$/i.test(value)
    ) {
      setSearchPerformed(true);
      setResults([]);
      setError('Please enter a valid Banner ID.');
      return;
    }

    // Require at least 2 characters for name searches
    if (
      !/^B\d+$/i.test(value) &&
      value.length < 2
    ) {
      setSearchPerformed(true);
      setResults([]);
      setError(
        'Enter at least 2 characters for a name search.'
      );
      return;
    }

    // Reset state before performing the search
    setSearchPerformed(true);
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

        if (parts.length === 1) {
          params = new URLSearchParams({
            lastName: parts[0],
            cardId
          });
        } else if (parts.length === 2) {
          params = new URLSearchParams({
            firstName: parts[0],
            lastName: parts[1],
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

      // Log the raw response for debugging
      const responseText =
        await response.text();

      console.log(
        'Raw Response:',
        responseText
      );

      if (
        responseText.includes(
          'Request timed out'
        )
      ) {
        throw new Error(
          'The employee search request timed out. Please try again.'
        );
      }

      let payload;

      try {
        payload = JSON.parse(
          responseText
        );
      } catch {
        throw new Error(
          'The API returned an invalid response.'
        );
      }

      console.log(
        'Employee Search Results:',
        JSON.stringify(
          payload,
          null,
          2
        )
      );

      if (!response.ok) {
        throw new Error(
          payload?.message ||
            'Search request failed.'
        );
      }

      if (payload?.found === false) {
        sessionStorage.removeItem(
          'selectedEmployee'
        );

        setResults([]);
        setError(
          payload.message ||
            'No employee found.'
        );

        return;
      }

      if (!payload?.personId) {
        sessionStorage.removeItem(
          'selectedEmployee'
        );

        setResults([]);
        setError(
          'No employee found.'
        );

        return;
      }
      
      // Set the search results
      setResults([payload]);

    } catch (err) {
      console.error(
        'Employee search failed:',
        err
      );

      sessionStorage.removeItem(
        'selectedEmployee'
      );

      setResults([]);

      setError(
        err?.message ||
          'Search failed.'
      );
    } finally {
      setLoading(false);
    }
  }, [
    searchValue,
    cardId,
    authenticatedEthosFetch,
    loading
  ]);


  const handleRowClick = (person) => {
    if (!person?.personId) {
      return;
    }
   
    // Set the selected employee in session storage
    sessionStorage.setItem(
      'selectedEmployee',
      JSON.stringify(person)
    );

    const currentUrl = new URL(window.location.href);

    currentUrl.pathname =
    `${currentUrl.pathname.replace(/\/$/, '')}/EmployeeDetails`;

    window.location.assign(currentUrl.toString());
    
    /*
     const detailsUrl =
        `${window.location.origin}/bccctest470/page/001G000000iHn61IAC/BCCC%20Developer%20Team%20SSewell/ExtensionEmployee/ExtensionEmployeeCard/`;

    console.log('Navigating to:', detailsUrl);

    window.location.assign(detailsUrl);
    */
    
    /*
    const pageLink =
      document.querySelector(
        'a[href*="EmployeeDetails"]'
      );


    if (pageLink) {
      window.location.href =
        pageLink.href;
    } else {
      console.error(
        'EmployeeDetails page link not found.'
      );
    }
    */

  };

  return (
    <div style={{ padding: '16px' }}>
      <style>
        {`
          .employee-search button,
          .employee-search svg {
            display: none !important;
          }
        `}
      </style>

      <Search
        id="employee-search"
        name="employeeSearch"
        className="employee-search"
        placeholder="Search by Banner ID or Name"
        value={searchValue}
        onClick={(e) => {
          e.stopPropagation();
        }}
        onFocus={(e) => {
          e.stopPropagation();
        }}
        onChange={(e) => {
          setSearchValue(
            e.target.value
          );
          setError('');
        }}
        onSearchInvoked={
          searchEmployees
        }
      />

      <div
        style={{
          marginTop: '12px',
          marginBottom: '12px'
        }}
      >
        <Button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();

            console.log(
              'Search button clicked'
            );

            searchEmployees();
          }}
          disabled={
            loading ||
            !searchValue.trim()
          }
        >
          Search
        </Button>
      </div>


      {loading && (
        <div style={{ marginTop: '10px' }}>
          <CircularProgress />
        </div>
      )}

      
      {searchPerformed && error && (
        <Typography
          color="error"
          style={{
            marginTop: '10px'
          }}
        >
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
                style={{
                  cursor: 'pointer'
                }}
                onClick={() =>
                  handleRowClick(person)
                }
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