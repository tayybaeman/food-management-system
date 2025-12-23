import React from 'react';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import { addOrder } from '../firebase/firestore';

const Cart = ({ cart, removeFromCart, user }) => {
  const navigate = useNavigate();
  
  const getTotalPrice = () => {
    return cart.reduce((sum, item) => sum + item.price, 0).toFixed(2);
  };

  const handleRemove = (index, item) => {
    Swal.fire({
      title: 'Remove Item?',
      text: `Do you want to remove ${item.name} from cart?`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, remove it!',
      cancelButtonText: 'No, keep it',
      background: '#1a1a1a',
      color: '#fff',
      confirmButtonColor: '#ffd700',
      cancelButtonColor: '#6c757d'
    }).then((result) => {
      if (result.isConfirmed) {
        removeFromCart(index);
        Swal.fire({
          title: 'Removed!',
          text: `${item.name} has been removed from cart`,
          icon: 'success',
          background: '#1a1a1a',
          color: '#fff',
          confirmButtonColor: '#ffd700'
        });
      }
    });
  };

  const handleCheckout = async () => {
    if (!user) {
      Swal.fire({
        title: 'Login Required',
        text: 'Please login to place an order',
        icon: 'warning',
        background: '#1a1a1a',
        color: '#fff',
        confirmButtonColor: '#ffd700'
      });
      navigate('/login');
      return;
    }

    if (cart.length === 0) {
      Swal.fire({
        title: 'Empty Cart',
        text: 'Your cart is empty. Add items to continue.',
        icon: 'warning',
        background: '#1a1a1a',
        color: '#fff',
        confirmButtonColor: '#ffd700'
      });
      return;
    }

    const orderData = {
      userId: user.uid,
      userEmail: user.email,
      items: cart,
      totalAmount: getTotalPrice(),
      status: 'pending'
    };

    const result = await addOrder(orderData);
    
    if (result.success) {
      Swal.fire({
        title: 'Order Placed!',
        text: 'Your order has been placed successfully',
        icon: 'success',
        background: '#1a1a1a',
        color: '#fff',
        confirmButtonColor: '#ffd700'
      });
      // Clear cart after successful order
      localStorage.removeItem('cart');
      window.location.reload();
    } else {
      Swal.fire({
        title: 'Error!',
        text: 'Failed to place order. Please try again.',
        icon: 'error',
        background: '#1a1a1a',
        color: '#fff',
        confirmButtonColor: '#ffd700'
      });
    }
  };

  return (
    <div className="container py-5">
      <h2 className="text-center mb-4 text-warning">Shopping Cart</h2>
      
      {cart.length === 0 ? (
        <div className="text-center py-5">
          <i className="fas fa-shopping-cart fa-5x text-warning mb-3"></i>
          <h3 className="text-white">Your cart is empty</h3>
          <button 
            className="btn btn-warning mt-3" 
            onClick={() => navigate('/menu')}
          >
            Browse Menu
          </button>
        </div>
      ) : (
        <>
          <div className="row">
            <div className="col-md-8">
              {cart.map((item, index) => (
                <div key={index} className="card mb-3 bg-dark text-white">
                  <div className="card-body d-flex justify-content-between align-items-center">
                    <div>
                      <h5 className="text-warning">{item.name}</h5>
                      <p className="mb-0">Price: ${item.price}</p>
                    </div>
                    <button 
                      className="btn btn-danger"
                      onClick={() => handleRemove(index, item)}
                    >
                      <i className="fas fa-trash"></i> Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="col-md-4">
              <div className="card bg-dark text-white">
                <div className="card-body">
                  <h4 className="text-warning">Order Summary</h4>
                  <hr />
                  <div className="d-flex justify-content-between mb-2">
                    <span>Items:</span>
                    <span>{cart.length}</span>
                  </div>
                  <div className="d-flex justify-content-between mb-3">
                    <strong>Total:</strong>
                    <strong className="text-warning">${getTotalPrice()}</strong>
                  </div>
                  <button 
                    className="btn btn-warning w-100"
                    onClick={handleCheckout}
                  >
                    Proceed to Checkout
                  </button>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;
