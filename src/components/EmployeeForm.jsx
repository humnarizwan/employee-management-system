
import { useEffect, useState } from 'react';
import { UserPlus, X, Save } from 'lucide-react';
import './EmployeeForm.css';

const initialForm = {
  name: '',
  email: '',
  department: '',
  position: '',
  phone: '',
  status: 'Active'
};

function EmployeeForm({ onSave, editingEmployee, onCancel }) {
  const [formData, setFormData] = useState(initialForm);
  const [error, setError] = useState('');

  useEffect(() => {
    if (editingEmployee) {
      setFormData({
        name: editingEmployee.name || '',
        email: editingEmployee.email || '',
        department: editingEmployee.department || '',
        position: editingEmployee.position || '',
        phone: editingEmployee.phone || '',
        status: editingEmployee.status || 'Active'
      });
    } else {
      setFormData(initialForm);
    }

    setError('');
  }, [editingEmployee]);

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    setError('');
  }

  function handleSubmit(e) {
    e.preventDefault();

    const result = onSave(formData);

    if (result === true) {
      setFormData(initialForm);
      setError('');
    } else if (typeof result === 'string') {
      setError(result);
    }
  }

  function handleCancel() {
    setFormData(initialForm);
    setError('');

    if (onCancel) {
      onCancel();
    }
  }

  return (
    <section className="employee-form-section" id="add-employee">

      <div className="form-heading">
        <div>
          <h2>
            <UserPlus size={21} />
            {editingEmployee ? 'Edit Employee' : 'Add New Employee'}
          </h2>

          <p>
            {editingEmployee
              ? 'Update employee information below.'
              : 'Fill in the details to create an employee record.'}
          </p>
        </div>
      </div>

      {error && (
        <div className="form-error">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit}>

        <div className="employee-form-grid">

          <div className="form-group">
            <label>Full Name *</label>
            <input
              type="text"
              name="name"
              placeholder="Enter full name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Email Address *</label>
            <input
              type="email"
              name="email"
              placeholder="example@email.com"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Department *</label>
            <select
              name="department"
              value={formData.department}
              onChange={handleChange}
              required
            >
              <option value="">Select Department</option>
              <option value="IT">IT</option>
              <option value="HR">HR</option>
              <option value="Marketing">Marketing</option>
              <option value="Finance">Finance</option>
              <option value="Sales">Sales</option>
              <option value="Design">Design</option>
            </select>
          </div>

          <div className="form-group">
            <label>Job Position</label>
            <input
              type="text"
              name="position"
              placeholder="e.g. Software Developer"
              value={formData.position}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Phone Number</label>
            <input
              type="tel"
              name="phone"
              placeholder="Enter phone number"
              value={formData.phone}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Employee Status</label>
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
            >
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>

        </div>

        <div className="form-actions">

          <button type="button" className="cancel-btn" onClick={handleCancel}>
            <X size={17} />
            Cancel
          </button>

          <button type="submit" className="save-btn">
            <Save size={17} />
            {editingEmployee ? 'Update Employee' : 'Save Employee'}
          </button>

        </div>

      </form>
    </section>
  );
}

export default EmployeeForm;
