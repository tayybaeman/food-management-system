import React, { useState } from 'react';
import { addContactMessage } from '../firebase/firestore';
import Swal from 'sweetalert2';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const result = await addContactMessage(formData);
    setLoading(false);

    if (result.success) {
      Swal.fire({
        title: 'Success!',
        text: 'Your message has been sent successfully',
        icon: 'success',
        background: '#1a1a1a',
        color: '#fff',
        confirmButtonColor: '#ffd700'
      });
      setFormData({ name: '', email: '', message: '' });
    } else {
      Swal.fire({
        title: 'Error!',
        text: 'Failed to send message. Please try again.',
        icon: 'error',
        background: '#1a1a1a',
        color: '#fff',
        confirmButtonColor: '#ffd700'
      });
    }
  };

  return (
    <div className="container py-5">
      <h2 className="text-center mb-4 text-warning">Contact Us</h2>
      
      <div className="row justify-content-center">
        <div className="col-md-8">
          <div className="card bg-dark text-white">
            <div className="card-body p-5">
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label">Name</label>
                  <input
                    type="text"
                    className="form-control"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Email</label>
                  <input
                    type="email"
                    className="form-control"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Message</label>
                  <textarea
                    className="form-control"
                    name="message"
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                    required
                  ></textarea>
                </div>

                <button 
                  type="submit" 
                  className="btn btn-warning w-100 fw-bold"
                  disabled={loading}
                >
                  {loading ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            </div>
          </div>

          <div className="mt-5 text-center">
            <h4 className="text-warning mb-4">Get In Touch</h4>
            <div className="row">
              <div className="col-md-4 mb-3">
                <i className="fas fa-phone fa-2x text-warning mb-2"></i>
                <p className="text-white">+92 300 1234567</p>
              </div>
              <div className="col-md-4 mb-3">
                <i className="fas fa-envelope fa-2x text-warning mb-2"></i>
                <p className="text-white">info@foodms.com</p>
              </div>
              <div className="col-md-4 mb-3">
                <i className="fas fa-map-marker-alt fa-2x text-warning mb-2"></i>
                <p className="text-white">Karachi, Pakistan</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
