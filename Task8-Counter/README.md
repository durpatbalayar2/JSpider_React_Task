// Salary greater than 30000
  const greaterThan = () => {
    const result = employeeData.filter(
      (emp) => emp.salary > 30000
    );

    setFilteredEmp(result);
  };

  // Salary less than 30000
  const lessThan = () => {
    const result = employeeData.filter(
      (emp) => emp.salary < 30000
    );

    setFilteredEmp(result);
  };

  // Salary between 20000 and 40000
  const betweenSalary = () => {
    const result = employeeData.filter(
      (emp) => emp.salary >= 20000 && emp.salary <= 40000
    );

    setFilteredEmp(result);
  };

  // Display all employees
  const showAll = () => {
    setFilteredEmp(employeeData);
  };