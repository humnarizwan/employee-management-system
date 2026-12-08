
import { Pencil, Trash2, Users, Search } from 'lucide-react';
import './EmployeeTable.css';

function EmployeeTable({
  employees = [],
  onEdit,
  onDelete,
  searchTerm,
  setSearchTerm,
  departmentFilter,
  setDepartmentFilter
}) {
  return (
    <section className="employee-table-section" id="employees">

      <div className="table-heading">
        <div>
          <h2>Employee Directory</h2>
          <p>Manage and view all your employee records.</p>
        </div>

        <div className="employee-count">
          <Users size={16} />
          {employees.length} Employees
        </div>
      </div>

      <div className="employee-controls">

        <div className="employee-search">
          <Search size={18} />

          <input
            type="text"
            placeholder="Search by name or department..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="employee-filter">
          <select
            value={departmentFilter}
            onChange={(e) => setDepartmentFilter(e.target.value)}
          >
            <option value="All">All Departments</option>
            <option value="IT">IT</option>
            <option value="HR">HR</option>
            <option value="Marketing">Marketing</option>
            <option value="Finance">Finance</option>
            <option value="Sales">Sales</option>
            <option value="Design">Design</option>
          </select>
        </div>

      </div>

      <div className="table-responsive">
        <table className="employee-table">

          <thead>
            <tr>
              <th>EMPLOYEE</th>
              <th>DEPARTMENT</th>
              <th>POSITION</th>
              <th>EMAIL</th>
              <th>STATUS</th>
              <th>ACTIONS</th>
            </tr>
          </thead>

          <tbody>
            {employees.length > 0 ? (

              employees.map((employee) => (

                <tr key={employee.id}>

                  <td>
                    <div className="employee-name-cell">
                      <div className="employee-avatar">
                        {employee.name.charAt(0).toUpperCase()}
                      </div>

                      <span>{employee.name}</span>
                    </div>
                  </td>

                  <td>{employee.department}</td>

                  <td>
                    {employee.position || 'Not specified'}
                  </td>

                  <td>{employee.email}</td>

                  <td>
                    <span className={`employee-status ${
                      employee.status === 'Active'
                        ? 'status-active'
                        : 'status-inactive'
                    }`}>
                      {employee.status}
                    </span>
                  </td>

                  <td>
                    <div className="employee-actions">

                      <button
                        className="edit-employee-btn"
                        onClick={() => onEdit(employee)}
                        title="Edit Employee"
                      >
                        <Pencil size={16} />
                      </button>

                      <button
                        className="delete-employee-btn"
                        onClick={() => onDelete(employee.id)}
                        title="Delete Employee"
                      >
                        <Trash2 size={16} />
                      </button>

                    </div>
                  </td>

                </tr>

              ))

            ) : (

              <tr>
                <td colSpan="6">
                  <div className="empty-employees">
                    <Users size={35} />
                    <h3>No Employees Found</h3>
                    <p>Try another search or department filter.</p>
                  </div>
                </td>
              </tr>

            )}
          </tbody>

        </table>
      </div>

    </section>
  );
}

export default EmployeeTable;
