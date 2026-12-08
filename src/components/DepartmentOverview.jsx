
import { Building2, Users } from 'lucide-react';
import './DepartmentOverview.css';

function DepartmentOverview({ employees = [] }) {
  const departments = [
    'IT',
    'HR',
    'Marketing',
    'Finance',
    'Sales',
    'Design'
  ];

  const totalEmployees = employees.length;

  return (
    <section className="department-overview" id="departments">
      <div className="department-heading">
        <div>
          <p className="department-label">TEAM STRUCTURE</p>
          <h2>Department Overview</h2>
          <p>Employee distribution across departments</p>
        </div>

        <div className="department-icon">
          <Building2 size={22} />
        </div>
      </div>

      <div className="department-grid">
        {departments.map((department) => {
          const count = employees.filter(
            employee => employee.department === department
          ).length;

          const percentage = totalEmployees
            ? Math.round((count / totalEmployees) * 100)
            : 0;

          return (
            <div className="department-card" key={department}>
              <div className="department-card-top">
                <div className="department-name">
                  <span className="department-dot"></span>
                  <h3>{department}</h3>
                </div>

                <span className="department-percentage">
                  {percentage}%
                </span>
              </div>

              <div className="department-count">
                <Users size={16} />
                <strong>{count}</strong>
                <span>Employees</span>
              </div>

              <div className="department-progress">
                <div
                  className="department-progress-fill"
                  style={{ width: `${percentage}%` }}
                ></div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default DepartmentOverview;
