import React, { useState } from "react";

const initialEmployees = [
  { id: 1, name: "Arun", gender: "Male", department: "IT", salary: 30000, active: true },
  { id: 2, name: "Priya", gender: "Female", department: "HR", salary: 45000, active: true },
  { id: 3, name: "Karthik", gender: "Male", department: "IT", salary: 25000, active: false },
  { id: 4, name: "Divya", gender: "Female", department: "Finance", salary: 50000, active: true },
];

export default function Employee() {
  // 1. Main Employee List State
  const [employees, setEmployees] = useState(initialEmployees);

  // 2. Simple Form States (For Add & Edit)
  const [name, setName] = useState("");
  const [gender, setGender] = useState("Male");
  const [department, setDepartment] = useState("IT");
  const [salary, setSalary] = useState("");
  const [active, setActive] = useState(true);
  const [editId, setEditId] = useState(null); // Remembers which ID we are editing

  // 3. Filter & Sort States
  const [search, setSearch] = useState("");
  const [genderFilter, setGenderFilter] = useState("All");
  const [deptFilter, setDeptFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [sortSalary, setSortSalary] = useState("none");

  // --- PART 3 & 4: ADD OR UPDATE EMPLOYEE ---
  const handleSave = (e) => {
    e.preventDefault(); // Prevents page reload

    if (editId !== null) {
      // UPDATE MODE: Replace the matching employee
      const updatedList = employees.map((emp) =>
        emp.id === editId
          ? { id: editId, name, gender, department, salary: Number(salary), active }
          : emp
      );
      setEmployees(updatedList);
      setEditId(null); // Exit edit mode
    } else {
      // ADD MODE: Create new employee and add to list
      const newEmp = {
        id: Date.now(),
        name: name,
        gender: gender,
        department: department,
        salary: Number(salary),
        active: active,
      };
      setEmployees([...employees, newEmp]);
    }

    // Clear the form boxes
    setName("");
    setGender("Male");
    setDepartment("IT");
    setSalary("");
    setActive(true);
  };

  // Fill form boxes when "Edit" button is clicked
  const startEdit = (emp) => {
    setEditId(emp.id);
    setName(emp.name);
    setGender(emp.gender);
    setDepartment(emp.department);
    setSalary(emp.salary);
    setActive(emp.active);
  };

  // --- PART 2: DELETE EMPLOYEE ---
  const deleteEmployee = (idToDelete) => {
    const updatedList = employees.filter((emp) => emp.id !== idToDelete);
    setEmployees(updatedList);
  };

  // --- PART 5: STEP-BY-STEP FILTER & SORT ---
  const visibleEmployees = employees.filter((emp) => {
    // 1. Check Name
    if (!emp.name.toLowerCase().includes(search.toLowerCase())) return false;

    // 2. Check Gender
    if (genderFilter !== "All" && emp.gender !== genderFilter) return false;

    // 3. Check Department
    if (deptFilter !== "All" && emp.department !== deptFilter) return false;

    // 4. Check Active/Inactive Status
    if (statusFilter === "Active" && emp.active === false) return false;
    if (statusFilter === "Inactive" && emp.active === true) return false;

    return true; // Passed all checks!
  });

  // Sort the filtered copy
  if (sortSalary === "lowToHigh") {
    visibleEmployees.sort((a, b) => a.salary - b.salary);
  }
  if (sortSalary === "highToLow") {
    visibleEmployees.sort((a, b) => b.salary - a.salary);
  }

  // --- PART 1: SUMMARY MATH ---
  const totalCount = visibleEmployees.length;
  const totalSalary = visibleEmployees.reduce((sum, emp) => sum + emp.salary, 0);
  const averageSalary = totalCount === 0 ? 0 : Math.round(totalSalary / totalCount);

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif", maxWidth: "850px", margin: "auto" }}>
      <h2>Employee Management Dashboard</h2>

      {/* Summary Section */}
      <div style={{ background: "#f0f4f8", padding: "12px", borderRadius: "6px", marginBottom: "20px" }}>
        <strong>Total Employees:</strong> {totalCount} &nbsp; | &nbsp;
        <strong>Average Salary:</strong> ₹{averageSalary.toLocaleString("en-IN")}
      </div>

      {/* Add / Edit Form */}
      <form onSubmit={handleSave} style={{ marginBottom: "20px", display: "flex", gap: "8px", flexWrap: "wrap" }}>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <select value={gender} onChange={(e) => setGender(e.target.value)}>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
        </select>

        <select value={department} onChange={(e) => setDepartment(e.target.value)}>
          <option value="IT">IT</option>
          <option value="HR">HR</option>
          <option value="Finance">Finance</option>
        </select>

        <input
          type="number"
          placeholder="Salary"
          value={salary}
          onChange={(e) => setSalary(e.target.value)}
          required
        />

        <label>
          <input
            type="checkbox"
            checked={active}
            onChange={(e) => setActive(e.target.checked)}
          />
          Active
        </label>

        <button type="submit">
          {editId !== null ? "Update Employee" : "Add Employee"}
        </button>
      </form>

      {/* Search, Filter & Sort Controls */}
      <div style={{ marginBottom: "15px", display: "flex", gap: "8px", flexWrap: "wrap" }}>
        <input
          type="text"
          placeholder="Search by name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select value={genderFilter} onChange={(e) => setGenderFilter(e.target.value)}>
          <option value="All">All Genders</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
        </select>

        <select value={deptFilter} onChange={(e) => setDeptFilter(e.target.value)}>
          <option value="All">All Departments</option>
          <option value="IT">IT</option>
          <option value="HR">HR</option>
          <option value="Finance">Finance</option>
        </select>

        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="All">All Status</option>
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>

        <select value={sortSalary} onChange={(e) => setSortSalary(e.target.value)}>
          <option value="none">Sort Salary: None</option>
          <option value="lowToHigh">Salary: Low to High</option>
          <option value="highToLow">Salary: High to Low</option>
        </select>
      </div>

      {/* Employee Table */}
      <table border="1" cellPadding="10" style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
        <thead>
          <tr style={{ background: "#eee" }}>
            <th>Name</th>
            <th>Gender</th>
            <th>Department</th>
            <th>Salary</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {visibleEmployees.length === 0 ? (
            <tr>
              <td colSpan="6" style={{ textAlign: "center" }}>No employees found</td>
            </tr>
          ) : (
            visibleEmployees.map((emp) => (
              <tr key={emp.id}>
                <td>{emp.name}</td>
                <td>{emp.gender}</td>
                <td>{emp.department}</td>
                <td>₹{emp.salary.toLocaleString("en-IN")}</td>
                <td>{emp.active ? "Active" : "Inactive"}</td>
                <td>
                  <button onClick={() => startEdit(emp)} style={{ marginRight: "6px" }}>
                    Edit
                  </button>
                  <button onClick={() => deleteEmployee(emp.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
