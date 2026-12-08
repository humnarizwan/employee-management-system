
import { useMemo, useState } from 'react';

import Header from './components/Header';
import Sidebar from './components/Sidebar';
import DashboardStats from './components/DashboardStats';
import DepartmentOverview from './components/DepartmentOverview';
import EmployeeForm from './components/EmployeeForm';
import EmployeeTable from './components/EmployeeTable';

import {
  getEmployees,
  addEmployee,
  updateEmployee,
  deleteEmployee,
  searchEmployees
} from './utils/employeeUtils';

import { validateEmployee } from './utils/validation';

import './App.css';

function App() {
  const [employees, setEmployees] = useState(() => getEmployees());

  const [searchTerm, setSearchTerm] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('All');
  const [editingEmployee, setEditingEmployee] = useState(null);

  // Search and department filtering
  const filteredEmployees = useMemo(() => {
    let result = searchEmployees(employees, searchTerm);

    if (departmentFilter !== 'All') {
      result = result.filter(
        employee => employee.department === departmentFilter
      );
    }

    return result;
  }, [employees, searchTerm, departmentFilter]);

  // Add or update employee
  function handleSaveEmployee(formData) {
    const cleanData = {
      ...formData,
      name: formData.name.trim(),
      email: formData.email.trim().toLowerCase(),
      department: formData.department.trim(),
      position: formData.position.trim(),
      phone: formData.phone.trim()
    };

    const error = validateEmployee(
      cleanData,
      employees,
      editingEmployee?.id || null
    );

    if (error) {
      return error;
    }

    let updatedEmployees;

    if (editingEmployee) {
      updatedEmployees = updateEmployee(
        employees,
        editingEmployee.id,
        cleanData
      );
    } else {
      updatedEmployees = addEmployee(employees, cleanData);
    }

    if (!updatedEmployees) {
      return 'Unable to save employee. Please try again.';
    }

    setEmployees(updatedEmployees);
    setEditingEmployee(null);

    return true;
  }

  // Edit employee
  function handleEditEmployee(employee) {
    setEditingEmployee(employee);

    document.getElementById('add-employee')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  }

  // Delete employee
  function handleDeleteEmployee(id) {
    const confirmed = window.confirm(
      'Are you sure you want to delete this employee?'
    );

    if (!confirmed) return;

    const updatedEmployees = deleteEmployee(employees, id);

    if (!updatedEmployees) {
      window.alert('Unable to delete employee.');
      return;
    }

    setEmployees(updatedEmployees);

    if (editingEmployee?.id === id) {
      setEditingEmployee(null);
    }
  }

  // Cancel editing
  function handleCancelEdit() {
    setEditingEmployee(null);
  }

  return (
    <div className="app-container">

      <Header />

      <div className="app-body">

        <Sidebar />

        <main className="app-main" id="dashboard">

          <div className="dashboard-content">

            {/* Dashboard Welcome */}
            <div className="welcome-section">

              <div>
                <p className="welcome-label">OVERVIEW</p>

                <h1>Employee Dashboard</h1>

                <p className="welcome-description">
                  Manage your team, track employees and keep everything organized.
                </p>
              </div>

              <div className="dashboard-date">
                {new Date().toLocaleDateString('en-US', {
                  weekday: 'long',
                  month: 'long',
                  day: 'numeric',
                  year: 'numeric'
                })}
              </div>

            </div>

            {/* Dashboard Statistics */}
            <DashboardStats employees={employees} />

            {/* Department Analytics */}
            <DepartmentOverview employees={employees} />

            {/* Employee Form */}
            <EmployeeForm
              onSave={handleSaveEmployee}
              editingEmployee={editingEmployee}
              onCancel={handleCancelEdit}
            />

            {/* Employee Directory */}
            <EmployeeTable
              employees={filteredEmployees}
              onEdit={handleEditEmployee}
              onDelete={handleDeleteEmployee}
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
              departmentFilter={departmentFilter}
              setDepartmentFilter={setDepartmentFilter}
            />

          </div>

        </main>

      </div>

    </div>
  );
}

export default App;
