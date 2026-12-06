import React from 'react';

import {
  Button
} from '@ellucian/react-design-system/core';

import EmailSection from '../components/EmailSection';
import PhoneSection from '../components/PhoneSection';
import AddressSection from '../components/AddressSection';
import SectionCard from '../components/SectionCard';
import EmploymentSection from '../components/EmploymentSection';
import EmergencyContactSection from '../components/EmergencyContactSection';
import EducationHistorySection from '../components/EducationHistorySection';

function EmployeeDetailsPage() {
  // Retrieve the selected employee data from sessionStorage
  const employeeData =
    sessionStorage.getItem('selectedEmployee');

  // Parse the employee data if it exists
  const employee = employeeData
    ? JSON.parse(employeeData)
    : null;

  const handleReturnToSearch = () => {
    sessionStorage.removeItem(
      'selectedEmployee'
    );

    window.history.back();
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';

    const [year, month, day] =
      dateString.split('-');

    return `${Number(month)}/${Number(day)}/${year}`;
  };

  if (!employee) {
    return (
      <div style={{ padding: '24px' }}>
        <h3>No Employee Selected</h3>

        <p>
          Please return to the Employee Search
          page and enter an employee ID or name.
        </p>

        <Button
          onClick={handleReturnToSearch}
        >
          Return to Search
        </Button>
      </div>
    );
  }

  const employeeName =
    `${employee.firstName || ''} ${
      employee.lastName || ''
    }`.trim();

  const pageStyle = {
    padding: '24px',
    backgroundColor: '#f5f7fa',
    minHeight: '100vh'
  };

  const headerStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    padding: '20px',
    borderRadius: '12px',
    marginBottom: '24px',
    border: '1px solid #e5e7eb',
    boxShadow:
      '0 2px 8px rgba(0,0,0,0.08)'
  };

  const gridStyle = {
    display: 'grid',
    gridTemplateColumns:
      'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '20px',
    marginBottom: '20px'
  };

  const rowStyle = {
    padding: '14px 0',
    borderBottom:
      '1px solid #e5e5e5'
  };

  const labelStyle = {
    color: '#6b7280',
    fontSize: '14px',
    marginBottom: '4px'
  };

  const valueStyle = {
    color: '#111827',
    fontSize: '16px'
  };

  return (
    <div style={pageStyle}>
      {/* Header */}
      <div style={headerStyle}>
        <div>
          <h1
            style={{
              margin: 0,
              color: '#111827',
              fontSize: '28px',
              fontWeight: '600'
            }}
          >
            {employeeName ||
              'Employee Details'}
          </h1>

          <p
            style={{
              margin: '6px 0 0',
              color: '#6b7280',
              fontSize: '14px'
            }}
          >
            Employee Profile
          </p>
        </div>

        <Button
          onClick={handleReturnToSearch}
        >
          ← Return to Search
        </Button>
      </div>

      {/* Top Row */}
      <div style={gridStyle}>
        <SectionCard title="General Information">
          <div style={rowStyle}>
            <div style={labelStyle}>
              Banner ID
            </div>

            <div style={valueStyle}>
              {employee.bannerId || 'N/A'}
            </div>
          </div>

          <div style={rowStyle}>
            <div style={labelStyle}>
              Roles
            </div>

            <div style={valueStyle}>
              {employee.roles?.length
                ? employee.roles
                    .map(
                      role =>
                        role.charAt(0).toUpperCase() +
                        role
                          .slice(1)
                          .toLowerCase()
                    )
                    .join(', ')
                : 'N/A'}
            </div>
          </div>
        </SectionCard>

        <SectionCard title="Employee Information">
          <EmploymentSection
            employee={employee}
          />
        </SectionCard>

        <SectionCard title="Personal Information">
          <div style={rowStyle}>
            <div style={labelStyle}>
              First Name
            </div>

            <div style={valueStyle}>
              {employee.firstName ||
                'N/A'}
            </div>
          </div>

          <div style={rowStyle}>
            <div style={labelStyle}>
              Last Name
            </div>

            <div style={valueStyle}>
              {employee.lastName ||
                'N/A'}
            </div>
          </div>

          <div style={rowStyle}>
            <div style={labelStyle}>
              Date of Birth
            </div>

            <div style={valueStyle}>
              {formatDate(
                employee.birthDate
              )}
            </div>
          </div>

          <div style={rowStyle}>
            <div style={labelStyle}>
              Gender
            </div>

            <div style={valueStyle}>
              {employee.gender
                ? employee.gender
                    .charAt(0)
                    .toUpperCase() +
                  employee.gender
                    .slice(1)
                    .toLowerCase()
                : 'N/A'}
            </div>
          </div>
        </SectionCard>

        <SectionCard title="Education">
          <EducationHistorySection
            employee={employee}
          />
        </SectionCard>
      </div>

      {/* Contact Information */}
      <div style={gridStyle}>
        <SectionCard title="Email Addresses">
          <EmailSection
            employee={employee}
          />
        </SectionCard>

        <SectionCard title="Phone Numbers">
          <PhoneSection
            employee={employee}
          />
        </SectionCard>

        <SectionCard title="Addresses">
          <AddressSection
            employee={employee}
          />
        </SectionCard>
      </div>

      {/* Emergency Contacts */}
      <SectionCard title="Emergency Contacts">
        <EmergencyContactSection
          employee={employee}
        />
      </SectionCard>
    </div>
  );
}

export default EmployeeDetailsPage;