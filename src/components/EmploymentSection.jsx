import React from 'react';
import PropTypes from 'prop-types';

function EmploymentSection({ employee }) {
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

  {/*
      const formatDate = (dateString) => {
    if (!dateString) {
      return 'N/A';
    }

    const [year, month, day] = dateString.split('-');

    return `${Number(month)}/${Number(day)}/${year}`;
  };
  */}
  
  const formatCurrency = (amount) => {
    if (
      amount === null ||
      amount === undefined
    ) {
      return 'N/A';
    }

    return amount.toLocaleString('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    });
  };

  const capitalizeFirstLetter = (value) => {
    if (!value) {
      return 'N/A';
    }

    return (
      value.charAt(0).toUpperCase() +
      value.slice(1).toLowerCase()
    );
  };

  return (
    <>

      <div style={rowStyle}>
        <div style={labelStyle}>
          WorkDay ID 
        </div>
        <div style={valueStyle}>
          {employee.workdayId || 'N/A'}
        </div>
      </div>
    
      <div style={rowStyle}>
        <div style={labelStyle}>
          Position 
        </div>
        <div style={valueStyle}>
          {employee.jobDescription || 'N/A'}
        </div>
      </div>
      {/*}
      <div style={rowStyle}>
        <div style={labelStyle}>
          Position
        </div>
        <div style={valueStyle}>
          {employee.position || 'N/A'}
        </div>
      </div>
      */}

      <div style={rowStyle}>
        <div style={labelStyle}>
          Employee Class 
        </div>
      {/*}
        <div style={valueStyle}>
          {employee.employeeClassCode || 'N/A'}
        </div>
      */}

        <div style={valueStyle}>
            {employee.employeeClassLongDesc
                ? `${employee.employeeClassLongDesc} (${employee.employeeClassCode || 'N/A'})`
                : employee.employeeClassCode || 'N/A'}
        </div>

      </div>

      <div style={rowStyle}>
        <div style={labelStyle}>
          Employment Status
        </div>
        <div style={valueStyle}>
          {capitalizeFirstLetter(
            employee.jobStatus
          )}
        </div>
      </div>
      
      <div style={rowStyle}>
        <div style={labelStyle}>
          Department
        </div>
        <div style={valueStyle}>
            {employee.departmentTitle
                ? `${employee.departmentTitle} (${employee.departmentCode || 'N/A'})`
                : employee.departmentCode || 'N/A'}
        </div>     
      </div>

       <div style={rowStyle}>
        <div style={labelStyle}>
          Division
        </div>
        <div style={valueStyle}>
          {employee.division || 'N/A'}
        </div>
      </div>

    {/*
          <div style={rowStyle}>
        <div style={labelStyle}>
          Effective Date
        </div>
        <div style={valueStyle}>
          {formatDate(
            employee.jobEffectiveOn
          )}
        </div>
      </div>
      */}


      <div style={rowStyle}>
        <div style={labelStyle}>
          Annual Salary
        </div>
        <div style={valueStyle}>
          {formatCurrency(
            employee.annualSalary
          )}
        </div>
      </div>
    </>
  );
}

EmploymentSection.propTypes = {
  employee: PropTypes.shape({
    jobDescription: PropTypes.string,
    position: PropTypes.string,
    employeeClassCode: PropTypes.string,
    employeeClassLongDesc: PropTypes.string,
    departmentCode: PropTypes.string,
    departmentTitle: PropTypes.string,
    division: PropTypes.string,
    jobStatus: PropTypes.string,
    jobEffectiveOn: PropTypes.string,
    annualSalary: PropTypes.number,
    workdayId: PropTypes.string
  }).isRequired
};

export default EmploymentSection;