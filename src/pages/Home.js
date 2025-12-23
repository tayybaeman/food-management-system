import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div>
      {/* Marquee for moving truck */}
      <marquee className="truck-marquee" scrollamount="10">🚚</marquee>

      {/* Carousel Section */}
      <div id="carouselExampleAutoplaying" className="carousel slide" data-bs-ride="carousel" data-bs-interval="1000">
        <div className="carousel-inner">
          <div className="carousel-item active">
            <img src="/C9.jpg" className="w-100" alt="Banner 1" />
          </div>
          <div className="carousel-item">
            <img src="/biryani.png" className="w-100" alt="Banner 2" />
          </div>
          <div className="carousel-item">
            <img src="/C6.jpg" className="d-block w-100" alt="Banner 3" />
          </div>
        </div>

        <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide="prev">
          <span className="carousel-control-prev-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Previous</span>
        </button>
        <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide="next">
          <span className="carousel-control-next-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Next</span>
        </button>
      </div>

      <br /><br /><br />

      {/* Mobile Notification Section */}
      <section className="container text-center py-5">
        <div className="p-4 bg-dark rounded shadow">
          <h2 className="mb-3 text-warning">Now Available on Mobile!</h2>
          <div className="d-flex justify-content-center align-items-center">
            <i className="fas fa-mobile-alt fa-2x me-3" style={{ color: '#FFD700' }}></i>
            <p className="lead text-white">Now you can manage orders on your mobile device anytime, anywhere!</p>
          </div>
        </div>
      </section>

      {/* Menu Items Section */}
      <section className="container my-5">
        <h2 className="text-center mb-4 text-warning">Our Menu</h2>
        <div className="row g-4">
          <div className="col-md-4">
            <div className="card p-3" style={{ backgroundColor: 'black' }}>
              <img src="/menu1.avif" className="card-img-top" alt="Pasta Delight" />
              <div className="card-body text-center">
                <h5 className="card-title text-warning">Pasta Delight</h5>
                <p className="card-text text-white">Creamy and rich pasta with a hint of basil.</p>
                <Link to="/menu">
                  <button className="btn btn-warning">Order Now</button>
                </Link>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card p-3" style={{ backgroundColor: 'black' }}>
              <img src="/menu2.avif" className="card-img-top" alt="Burger Blast" />
              <div className="card-body text-center">
                <h5 className="card-title text-warning">Burger Blast</h5>
                <p className="card-text text-white">Juicy and loaded with fresh veggies and cheese.</p>
                <Link to="/menu">
                  <button className="btn btn-warning">Order Now</button>
                </Link>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card p-3" style={{ backgroundColor: 'black' }}>
              <img src="/menu3.jpeg" className="card-img-top" alt="Taco Fiesta" />
              <div className="card-body text-center">
                <h5 className="card-title text-warning">Taco Fiesta</h5>
                <p className="card-text text-white">Spicy and flavorful tacos with a Mexican touch.</p>
                <Link to="/menu">
                  <button className="btn btn-warning">Order Now</button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Chef Profiles Section */}
      <section className="container text-center py-5">
        <h2 className="mb-4 text-warning">Meet Our Top Chefs</h2>
        <div className="row">
          <div className="col-md-4 text-center">
            <img src="/chef am.jpeg" className="rounded-circle mb-3" alt="Chef Amna" style={{ width: '150px', height: '150px' }} />
            <h5 className="text-info">Chef Amna</h5>
            <p className="text-white">Master of Asian Food</p>
          </div>

          <div className="col-md-4 text-center">
            <img src="/chef tayyaba.jpeg" className="rounded-circle mb-3" alt="Chef Tayyaba" style={{ width: '150px', height: '150px' }} />
            <h5 className="text-info">Chef Tayyaba</h5>
            <p className="text-white">Master of Italian Cuisine</p>
          </div>

          <div className="col-md-4 text-center">
            <img src="/chef babey.jpeg" className="rounded-circle mb-3" alt="Chef Areeba" style={{ width: '150px', height: '150px' }} />
            <h5 className="text-info">Chef Areeba</h5>
            <p className="text-white">Master of Fast Food</p>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="container text-center py-5">
        <div className="p-4 bg-dark rounded shadow">
          <h2 className="text-white">Orders Served</h2>
          <h1 style={{ color: '#FFD700', fontSize: '4rem' }}>10,234</h1>
          <p className="text-white">People have enjoyed our dishes worldwide!</p>
        </div>
      </section>
    </div>
  );
};

export default Home;
