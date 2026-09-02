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

import {
  useData,
  useCardInfo
} from '@ellucian/experience-extension-utils';

//import EmployeeDetailsPage from '../page/EmployeeDetailsPage';

function ExtensionEmployeeCard() {
  console.log('ExtensionEmployeeCard rendered');
  const { authenticatedEthosFetch } = useData();
  const { cardId } = useCardInfo();

  const [searchValue, setSearchValue] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  //const [selectedEmployee, setSelectedEmployee] = useState(null);

  /*
    searchEmployees is a function that performs an asynchronous search for employees based on the searchValue state.  
    It uses the authenticatedEthosFetch function to make a GET request to the "ss-dc-bccc-search-employee" endpoint with appropriate query parameters. 
    The function handles different search formats, such as Banner ID or name, and updates the results state with the search results. 
    It also manages loading and error states to provide feedback to the user during the search process.
  */
  /* Its only called once when the user clicks the search button or presses enter in the search input field. */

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
        `ss-dc-bccc-search-employee?${params}`,
        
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
    searchValue,
    cardId,
    authenticatedEthosFetch,
    loading
  ]);

  /* The following code checks if a selected employee exists. If it does, it renders the EmployeeDetailsPage component, 
     passing the selected employee and a callback function to reset the selected employee state when the user navigates back. 
     If no employee is selected, it renders the search interface, allowing users to search for employees by Banner ID or name. 
     The search results are displayed in a table format, and clicking on a row sets the selected employee state, 
     triggering the display of detailed information. 
  */
  /*
  if (selectedEmployee) {
    return (
      <EmployeeDetailsPage
        employee={selectedEmployee}
        onBack={() => setSelectedEmployee(null)}
      />
    );
  }
  */

  /* The following code renders the search interface for employees. It includes a search input field, a loading indicator,
     error messages, and a table to display search results. Users can search for employees by Banner ID or name, 
     and clicking on a row in the results table sets the selected employee state, triggering the display of detailed information.
  */
  return (
    <div style={{ padding: '16px' }}>
      {/*
      <Search
        id="employee-search"
        name="employeeSearch"
        placeholder="Search by Banner ID or Name"
        value={searchValue}
        onFocus={() => {
          console.log('Search box focused');
        }}
        onClick={() => {
          console.log('Search box clicked');
        }}
        onChange={(e) => {
          console.log('onChange:', e.target.value);
          setSearchValue(e.target.value);
        }}
        onSearchInvoked={() => {
          console.log('onSearchInvoked fired');
          searchEmployees();
        }}
      />
      */}    
      {/*  
      <div
        onClick={(e) => {
          console.log('DIV CLICK');
          console.log('target:', e.target);
          console.log('currentTarget:', e.currentTarget);
        }}
      >
        <Search
          id="employee-search"
          name="employeeSearch"
          placeholder="Search by Banner ID or Name"
          value={searchValue}
          onFocus={() => console.log('Search box focused')}
          onClick={() => console.log('Search box clicked')}
          onChange={(e) => {
            console.log('onChange:', e.target.value);
            setSearchValue(e.target.value);
          }}
          onSearchInvoked={() => {
            console.log('onSearchInvoked fired');
            searchEmployees();
          }}
        />
      </div>
      */}

      <Search
        id="employee-search"
        name="employeeSearch"
        placeholder="Search by Banner ID or Name"
        value={searchValue}
        onClick={(e) => {
          console.log('Search box clicked');
          e.stopPropagation();
        }}
        onFocus={() => {
          console.log('Search box focused');
        }}
        onChange={(e) => {
          setSearchValue(e.target.value);
        }}
        onSearchInvoked={searchEmployees}
      />
      {loading && <CircularProgress />}

      {error && (
        <Typography color="error">
          {error}
        </Typography>
      )}
      {/* The following code checks if there are any search results. If there are, it renders a table to display the results. 
         Each row in the table represents an employee, and clicking on a row sets the selected employee state, triggering the display of detailed information. 
         The table includes columns for Banner ID, First Name, and Last Name. 
      */}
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
 
         {/* The following code maps over the search results and creates a table row for each employee. Each row displays the employee's Banner ID, First Name, and Last Name. 
            Clicking on a row sets the selected employee state, which triggers the display of detailed information for that employee. 
            The table rows are styled to indicate that they are clickable by changing the cursor to a pointer on hover.
         */}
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

                  console.log(
                    'Saved Employee:',
                    sessionStorage.getItem('selectedEmployee')
                  );

                
                  const pageLink = document.querySelector(
                    'a[href*="/page/"]'
                  );

                  console.log('Page Link:', pageLink);
                  
                  if (pageLink) {
                    console.log('Navigating to:', pageLink.href);
                    window.location.href = pageLink.href;
                  } else {
                    console.error('No page link found');
                  }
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

ExtensionEmployeeCard.propTypes = {
  classes: PropTypes.object
};

export default ExtensionEmployeeCard;