
const allowedDomains = [
  'gmail.com',
  'yahoo.com',
  'yahoo.co.uk',
  'outlook.com',
  'hotmail.com',
  'live.com',
  'icloud.com',
  'proton.me',
  'protonmail.com'
];

export function validateEmployee(employee, employees, editingId = null) {

  if (!employee.name.trim()) {
    return 'Employee name is required.';
  }

  const email = employee.email.trim().toLowerCase();

  if (!email) {
    return 'Email address is required.';
  }

  const emailPattern =
    /^[a-z0-9]+([._%+-][a-z0-9]+)*@[a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z]{2,}$/;

  if (!emailPattern.test(email)) {
    return 'Please enter a valid email address.';
  }

  const domain = email.split('@')[1];

  if (!allowedDomains.includes(domain)) {
    return 'Please use a supported email provider such as Gmail, Yahoo or Outlook.';
  }

  const emailExists = employees.some(existingEmployee =>
    existingEmployee.email.toLowerCase() === email &&
    existingEmployee.id !== editingId
  );

  if (emailExists) {
    return 'This email address is already registered.';
  }

  if (!employee.department.trim()) {
    return 'Please select a department.';
  }

  return null;
}
