import React, { useState } from 'react';
import axios from 'axios';
import FormInput from '../components/FormInput';
// Note: Keeping Button import if you plan to use it elsewhere, though it's unused in the current snippet
import Button from '../components/Button';

const RegistrationSection = ({ isOpen, onOpen, onClose }) => {
  const [form, setForm] = useState({
    studentName: '',
    age: '',
    email: '',
    phone: '',
    message: ''
  });
  
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
    
    // Clear the specific error when the user starts typing again
    if (errors[e.target.name]) {
      setErrors({
        ...errors,
        [e.target.name]: ''
      });
    }
  };

  const validateForm = () => {
    const newErrors = {};

    // Name validation
    if (!form.studentName.trim()) {
      newErrors.studentName = 'Student name is required.';
    } else if (form.studentName.trim().length < 2) {
      newErrors.studentName = 'Name must be at least 2 characters long.';
    }

    // Age validation
    if (!form.age) {
      newErrors.age = 'Age is required.';
    } else if (isNaN(form.age) || form.age < 8 || form.age > 14) {
      newErrors.age = 'Student age must be between 8 and 14.';
    }

    // Email validation using standard Regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email.trim()) {
      newErrors.email = 'Email is required.';
    } else if (!emailRegex.test(form.email)) {
      newErrors.email = 'Please enter a valid email address.';
    }

    // Phone validation (Requires 10 digits, ignoring spaces/dashes)
    const phoneRegex = /^\d{10}$/;
    const strippedPhone = form.phone.replace(/[-+()\s]/g, '');
    if (!form.phone.trim()) {
      newErrors.phone = 'Phone number is required.';
    } else if (!phoneRegex.test(strippedPhone)) {
      newErrors.phone = 'Please enter a valid 10-digit phone number.';
    }

    setErrors(newErrors);
    
    // Return true if the errors object is empty (meaning the form is valid)
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault(); 
    
    // Trigger validation; stop execution if validation fails
    if (!validateForm()) {
      setStatus(''); // Clear any previous API status messages
      return;
    }

    setLoading(true);
    setStatus('Sending your registration...');

    try {
      const response = await axios.post('http://localhost:5000/api/enquiry', form);

      if (response.data.success) {
        setStatus('Success! Registration secured.');
        setForm({
          studentName: '',
          age: '',
          email: '',
          phone: '',
          message: ''
        });
        setErrors({});
      }
    } catch (error) {
      console.error('Axios error:', error);
      
      if (error.response) {
        setStatus(`Error: ${error.response.data.message || 'Registration failed.'}`);
      } else if (error.request) {
        setStatus('Network error. Is your backend server running on port 5000?');
      } else {
        setStatus('An unexpected error occurred.');
      }
    } finally {
      setLoading(false);
    }
  };

  // Helper styles for inline validation messages
  const errorStyle = {
    color: '#ef4444',
    fontSize: '0.85rem',
    marginTop: '-4px',
    marginBottom: '12px',
    display: 'block',
    fontWeight: '600'
  };

  return (
    <section className="section registration-section" id="registration">
      <div className="registration-copy">
        <p className="eyebrow">Registration form</p>
        <h2>Reserve a seat for the workshop</h2>
        <p>
          Share student details so the team can confirm enrollment
          and send class access information.
        </p>
        <div className="registration-highlights" aria-label="Workshop summary">
          <span>4 weeks</span>
          <span>Online</span>
          <span>Rs. 2,999</span>
        </div>
        <button
          type="button"
          className="button registration-open-button"
          onClick={onOpen}
        >
          Open Registration form
        </button>
      </div>

      {isOpen && (
        <div className="modal-backdrop" role="presentation" onMouseDown={onClose}>
          <div
            className="modal-shell"
            role="dialog"
            aria-modal="true"
            aria-labelledby="registration-modal-title"
            onMouseDown={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close"
              onClick={onClose}
            >
              x
            </button>

            <form className="registration-form" onSubmit={handleSubmit} noValidate>
              <div className="form-card-header">
                <span>Early access</span>
                <h3 id="registration-modal-title">
                  Start your robotics journey
                </h3>
                <p>Seats are reviewed for the 15 July batch.</p>
              </div>

              <div>
                <FormInput
                  id="studentName"
                  label="Student name"
                  name="studentName"
                  value={form.studentName}
                  onChange={handleChange}
                  placeholder="Enter student name"
                />
                {errors.studentName && <span style={errorStyle}>{errors.studentName}</span>}
              </div>

              <div>
                <FormInput
                  id="age"
                  label="Student age"
                  name="age"
                  type="number"
                  min="8"
                  max="14"
                  value={form.age}
                  onChange={handleChange}
                  placeholder="8-14"
                />
                {errors.age && <span style={errorStyle}>{errors.age}</span>}
              </div>

              <div>
                <FormInput
                  id="email"
                  label="Email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="student@example.com"
                />
                {errors.email && <span style={errorStyle}>{errors.email}</span>}
              </div>

              <div>
                <FormInput
                  id="phone"
                  label="Phone"
                  name="phone"
                  type="tel"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="Enter phone number"
                />
                {errors.phone && <span style={errorStyle}>{errors.phone}</span>}
              </div>

              <label className="form-field" htmlFor="message" style={{ gridColumn: '1 / -1' }}>
                <span>Message (Optional)</span>
                <textarea
                  id="message"
                  name="message"
                  placeholder="Any question or note for the team"
                  rows="4"
                  value={form.message}
                  onChange={handleChange}
                ></textarea>
              </label>

              <button type="submit" className="submit-button" disabled={loading}>
                {loading ? 'Processing...' : 'Submit Registration Request'}
              </button>
              
              {status && (
                <p className="form-status" style={{ 
                  color: status.includes('Error') || status.includes('Network') || status.includes('error') ? '#a60000' : '#006622',
                  backgroundColor: status.includes('Error') || status.includes('Network') || status.includes('error') ? '#fbeaea' : '#eafbf0'
                }}>
                  {status}
                </p>
              )}
            </form>
          </div>
        </div>
      )}
    </section>
  );
};

export default RegistrationSection;