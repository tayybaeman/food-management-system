import React from 'react';

const Footer = () => {
  return (
    <footer className="footer py-4 mt-5 text-center" style={{ backgroundColor: '#111' }}>
      <p>&copy; 2024 Food Management System. All Rights Reserved.</p>
      <p>
        Follow us on{' '}
        <a href="#" style={{ color: '#FFD700' }}>Facebook</a>,{' '}
        <a href="#" style={{ color: '#FFD700' }}>Instagram</a>, and{' '}
        <a href="#" style={{ color: '#FFD700' }}>Twitter</a>.
      </p>
    </footer>
  );
};

export default Footer;
