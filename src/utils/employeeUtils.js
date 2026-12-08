
import demoEmployees from '../data/employees.json';

const STORAGE_KEY = 'peopleHubEmployees';
const INIT_KEY = 'peopleHubInitialized';

// Load employees
export function getEmployees() {
  try {
    const storedData = localStorage.getItem(STORAGE_KEY);
    const initialized = localStorage.getItem(INIT_KEY);

    // Already initialized: use saved data
    if (initialized === 'true') {
      return storedData ? JSON.parse(storedData) : [];
    }

    // Preserve existing employee records
    if (storedData) {
      const existingEmployees = JSON.parse(storedData);

      if (Array.isArray(existingEmployees) && existingEmployees.length > 0) {
        localStorage.setItem(INIT_KEY, 'true');
        return existingEmployees;
      }
    }

    // First initialization: load JSON demo data
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(demoEmployees)
    );

    localStorage.setItem(INIT_KEY, 'true');

    return demoEmployees;

  } catch (error) {
    console.error('Error loading employees:', error);
    return [];
  }
}

// Save employees
export function saveEmployees(employees) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(employees));
    localStorage.setItem(INIT_KEY, 'true');
    return true;
  } catch (error) {
    console.error('Error saving employees:', error);
    return false;
  }
}

// Add employee
export function addEmployee(employees, employee) {
  const newEmployee = {
    ...employee,
    id: crypto.randomUUID(),
    dateJoined: new Date().toISOString()
  };

  const updatedEmployees = [...employees, newEmployee];

  return saveEmployees(updatedEmployees)
    ? updatedEmployees
    : null;
}

// Update employee
export function updateEmployee(employees, id, updatedData) {
  const updatedEmployees = employees.map(employee =>
    employee.id === id
      ? { ...employee, ...updatedData }
      : employee
  );

  return saveEmployees(updatedEmployees)
    ? updatedEmployees
    : null;
}

// Delete employee
export function deleteEmployee(employees, id) {
  const updatedEmployees = employees.filter(
    employee => employee.id !== id
  );

  return saveEmployees(updatedEmployees)
    ? updatedEmployees
    : null;
}

// Search employees
export function searchEmployees(employees, searchTerm) {
  const term = searchTerm.trim().toLowerCase();

  if (!term) return employees;

  return employees.filter(employee =>
    employee.name.toLowerCase().includes(term) ||
    employee.department.toLowerCase().includes(term)
  );
}
