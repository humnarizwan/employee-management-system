
import {
  Users,
  UserCheck,
  Building2,
  UserPlus
} from 'lucide-react';

import './DashboardStats.css';

function DashboardStats({ employees = [] }) {
  const totalEmployees = employees.length;

  const activeEmployees = employees.filter(
    employee => employee.status === 'Active'
  ).length;

  const departments = new Set(
    employees.map(employee => employee.department).filter(Boolean)
  ).size;

  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();

  const newEmployees = employees.filter(employee => {
    if (!employee.dateJoined) return false;

    const date = new Date(employee.dateJoined);

    return (
      date.getMonth() === currentMonth &&
      date.getFullYear() === currentYear
    );
  }).length;

  const stats = [
    {
      title: 'Total Employees',
      value: totalEmployees,
      icon: Users,
      color: 'pink'
    },
    {
      title: 'Active Employees',
      value: activeEmployees,
      icon: UserCheck,
      color: 'green'
    },
    {
      title: 'Departments',
      value: departments,
      icon: Building2,
      color: 'purple'
    },
    {
      title: 'New Employees',
      value: newEmployees,
      icon: UserPlus,
      color: 'orange'
    }
  ];

  return (
    <div className="stats-grid">
      {stats.map((stat, index) => {
        const Icon = stat.icon;

        return (
          <div className="stat-card" key={index}>
            <div className={`stat-icon ${stat.color}`}>
              <Icon size={23} />
            </div>

            <div className="stat-details">
              <p>{stat.title}</p>
              <h2>{stat.value}</h2>
            </div>

            <div className="stat-bottom">
              <span>Updated automatically</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default DashboardStats;
