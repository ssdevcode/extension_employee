import React, { useEffect, useState } from 'react';

function Home() {
  const [employee, setEmployee] = useState(null);

  useEffect(() => {
    const data = sessionStorage.getItem('selectedEmployee');

    if (data) {
      setEmployee(JSON.parse(data));
    }
  }, []);

  return (
    <div>
      <h2>Employee Information</h2>

      {employee && (
        <>
          <p>Banner ID: {employee.bannerId}</p>
          <p>First Name: {employee.firstName}</p>
          <p>Last Name: {employee.lastName}</p>
        </>
      )}
    </div>
  );
}

export default Home;