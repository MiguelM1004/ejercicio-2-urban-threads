import { useState } from 'react';
import './Products.css';

const productosData = [
  {
    id: 1,
    nombre: 'Camiseta Básica Urban',
    material: 'Algodón 100% orgánico',
    precio: 29,
    icono: (
      <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#bbbbbb" strokeWidth="1.2">
        <path d="M20.38 3.46L16 2a4 4 0 01-8 0L3.62 3.46a2 2 0 00-1.34 2.23l.58 3.57a1 1 0 00.99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 002-2V10h2.15a1 1 0 00.99-.84l.58-3.57a2 2 0 00-1.34-2.23z"/>
      </svg>
    ),
  },
  {
    id: 2,
    nombre: 'Jeans Slim Fit',
    material: 'Denim premium stretch',
    precio: 89,
    icono: (
      <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#bbbbbb" strokeWidth="1.2">
        <rect x="6" y="2" width="5" height="20" rx="2"/><rect x="13" y="2" width="5" height="20" rx="2"/>
      </svg>
    ),
  },
  {
    id: 3,
    nombre: 'Sudadera Oversize',
    material: 'Algodón French Terry',
    precio: 65,
    icono: (
      <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#bbbbbb" strokeWidth="1.2">
        <circle cx="12" cy="12" r="3"/><path d="M19.07 4.93a10 10 0 010 14.14M4.93 4.93a10 10 0 000 14.14"/>
      </svg>
    ),
  },
  {
    id: 4,
    nombre: 'Chaqueta Bomber',
    material: 'Nylon resistente al agua',
    precio: 120,
    icono: (
      <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#bbbbbb" strokeWidth="1.2">
        <polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"/>
      </svg>
    ),
  },
  {
    id: 5,
    nombre: 'Gorra Snapback',
    material: 'Bordado premium',
    precio: 35,
    icono: (
      <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#bbbbbb" strokeWidth="1.2">
        <circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/>
        <path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/>
      </svg>
    ),
  },
  {
    id: 6,
    nombre: 'Zapatillas Urban',
    material: 'Suela de goma antideslizante',
    precio: 95,
    icono: (
      <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#bbbbbb" strokeWidth="1.2">
        <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
      </svg>
    ),
  },
];

function Products() {
  const [notificacion, setNotificacion] = useState('');

  const handleAnadir = (producto) => {
    const carritoActual = JSON.parse(localStorage.getItem('carrito') || '[]');
    carritoActual.push(producto);
    localStorage.setItem('carrito', JSON.stringify(carritoActual));
    console.log('Producto añadido al carrito:', producto);
    setNotificacion(`"${producto.nombre}" añadido`);
    setTimeout(() => setNotificacion(''), 2500);
  };

  return (
    <main className="products-page">

      <div className="products-header">
        <h2>NUESTRA COLECCIÓN</h2>
        <p>Estilo urbano para cada ocasión</p>
      </div>

      {notificacion && <div className="notificacion">{notificacion}</div>}

      <div className="products-grid">
        {productosData.map((producto) => (
          <div key={producto.id} className="product-card">
            <div className="product-image">
              {producto.icono}
            </div>
            <div className="product-info">
              <h3>{producto.nombre}</h3>
              <p>{producto.material}</p>
              <div className="product-footer">
                <span className="product-price">€{producto.precio}</span>
                <button className="add-btn" onClick={() => handleAnadir(producto)}>
                  AÑADIR
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

    </main>
  );
}

export default Products;
