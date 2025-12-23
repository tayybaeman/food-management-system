import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { logout } from '../firebase/auth';
import Swal from 'sweetalert2';

const Navbar = ({ user, cartCount }) => {
  const navigate = useNavigate();

  const handleLogout = async () => {
    const result = await Swal.fire({
      title: 'Logout',
      text: 'Are you sure you want to logout?',
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#FFD700',
      cancelButtonColor: '#6c757d',
      confirmButtonText: 'Yes, logout',
      background: '#1a1a1a',
      color: '#fff'
    });

    if (result.isConfirmed) {
      await logout();
      navigate('/login');
      Swal.fire({
        title: 'Logged Out!',
        text: 'You have been successfully logged out.',
        icon: 'success',
        background: '#1a1a1a',
        color: '#fff',
        confirmButtonColor: '#FFD700'
      });
    }
  };

  return (
    <nav className="navbar navbar-expand-lg">
      <div className="container">
        <Link className="navbar-brand" to="/">
          <img src="/logo-yellow.png" alt="Logo" height="70" />
        </Link>
        
        <button 
          className="navbar-toggler" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0 gap-4 design">
            <li className="nav-item">
              <Link className="nav-link text-white fw-bold" to="/">Home</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-white fw-bold" to="/menu">Menu</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-white fw-bold" to="/recipes">Recipes</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-white fw-bold" to="/contact">Contact</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-white fw-bold" to="/feedback">Feedback</Link>
            </li>
          </ul>

          {user ? (
            <>
              <span className="text-white me-3">Welcome, {user.email}</span>
              <button 
                className="btn btn-primary me-2 fw-bold" 
                onClick={handleLogout}
              >
                Logout
              </button>
            </>
          ) : (
            <Link to="/login">
              <button className="btn btn-primary me-2 fw-bold">Login</button>
            </Link>
          )}
          
          <Link to="/cart">
            <button className="cart me-2">
              Add to Cart {cartCount > 0 && `(${cartCount})`}
            </button>
          </Link>

          <button className="cart-btn">
            <i className="fas fa-shopping-cart"></i>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
