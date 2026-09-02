import React from 'react';

import EmailSection from '../components/EmailSection';
import PhoneSection from '../components/PhoneSection';
import AddressSection from '../components/AddressSection';
import SectionCard from '../components/SectionCard';
import EmploymentSection from '../components/EmploymentSection';
import EmergencyContactSection from '../components/EmergencyContactSection';

function EmployeeDetailsPage() {
  const employeeData =
    sessionStorage.getItem('selectedEmployee');

  const employee = employeeData
    ? JSON.parse(employeeData)
    : null;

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
          page and select an employee.
        </p>
      </div>
    );
  }

  const rowStyle = {
    padding: '14px 0',
    borderBottom: '1px solid #e5e5e5'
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
    <div
      style={{
        padding: '24px',
        backgroundColor: '#efefef',
        minHeight: '100vh'
      }}
    >
      <div
        style={{
          display: 'grid',
          gridTemplateColumns:
            'repeat(3, 1fr)',
          gap: '20px',
          alignItems: 'start'
        }}
      >
        {/* General Information */}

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
                ? employee.roles.join(', ')
                : 'N/A'}
            </div>
          </div>
        </SectionCard>

        {/* Employment */}

        <SectionCard title="Employment">
          <EmploymentSection
            employee={employee}
          />
        </SectionCard>

        {/* Personal Information */}

        <SectionCard title="Personal Information">
          <div style={rowStyle}>
            <div style={labelStyle}>
              First Name
            </div>

            <div style={valueStyle}>
              {employee.firstName || 'N/A'}
            </div>
          </div>

          <div style={rowStyle}>
            <div style={labelStyle}>
              Last Name
            </div>

            <div style={valueStyle}>
              {employee.lastName || 'N/A'}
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
              {employee.gender || 'N/A'}
            </div>
          </div>

          <div
            style={{
              marginTop: '24px'
            }}
          >
            <h3
              style={{
                marginBottom: '16px',
                color: '#111827'
              }}
            >
              Emails
            </h3>

            <EmailSection
              employee={employee}
            />
          </div>

          <div
            style={{
              marginTop: '24px'
            }}
          >
            <h3
              style={{
                marginBottom: '16px',
                color: '#111827'
              }}
            >
              Phones
            </h3>

            <PhoneSection
              employee={employee}
            />
          </div>

          <div
            style={{
              marginTop: '24px'
            }}
          >
            <h3
              style={{
                marginBottom: '16px',
                color: '#111827'
              }}
            >
              Addresses
            </h3>

            <AddressSection
              employee={employee}
            />
          </div>
        </SectionCard>

        {/* Emergency Contacts */}

        <SectionCard title="Emergency Contacts">
          <EmergencyContactSection
            employee={employee}
          />
        </SectionCard>
      </div>
    </div>
  );
}

export default EmployeeDetailsPage;