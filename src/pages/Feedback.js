import React, { useState } from 'react';
import { addFeedback } from '../firebase/firestore';
import Swal from 'sweetalert2';

const Feedback = ({ user }) => {
  const [formData, setFormData] = useState({
    name: '',
    rating: 5,
    comment: ''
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

    const feedbackData = {
      ...formData,
      userEmail: user ? user.email : 'Anonymous',
      userId: user ? user.uid : null
    };

    const result = await addFeedback(feedbackData);
    setLoading(false);

    if (result.success) {
      Swal.fire({
        title: 'Thank You!',
        text: 'Your feedback has been submitted successfully',
        icon: 'success',
        background: '#1a1a1a',
        color: '#fff',
        confirmButtonColor: '#ffd700'
      });
      setFormData({ name: '', rating: 5, comment: '' });
    } else {
      Swal.fire({
        title: 'Error!',
        text: 'Failed to submit feedback. Please try again.',
        icon: 'error',
        background: '#1a1a1a',
        color: '#fff',
        confirmButtonColor: '#ffd700'
      });
    }
  };

  return (
    <div className="container py-5">
      <h2 className="text-center mb-4 text-warning">Share Your Feedback</h2>
      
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
                  <label className="form-label">Rating</label>
                  <select
                    className="form-control"
                    name="rating"
                    value={formData.rating}
                    onChange={handleChange}
                  >
                    <option value="5">⭐⭐⭐⭐⭐ Excellent</option>
                    <option value="4">⭐⭐⭐⭐ Very Good</option>
                    <option value="3">⭐⭐⭐ Good</option>
                    <option value="2">⭐⭐ Fair</option>
                    <option value="1">⭐ Poor</option>
                  </select>
                </div>

                <div className="mb-3">
                  <label className="form-label">Your Feedback</label>
                  <textarea
                    className="form-control"
                    name="comment"
                    rows="5"
                    value={formData.comment}
                    onChange={handleChange}
                    placeholder="Tell us about your experience..."
                    required
                  ></textarea>
                </div>

                <button 
                  type="submit" 
                  className="btn btn-warning w-100 fw-bold"
                  disabled={loading}
                >
                  {loading ? 'Submitting...' : 'Submit Feedback'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Feedback;
