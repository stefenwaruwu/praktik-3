import React, { useState } from 'react';
import './App.css';

// Import komponen
import Header from './components/Header/Header';
import UserCard from './components/UserCard/UserCard';
import ProductList from './components/ProductList/ProductList';
import Button from './components/Button/Button';

function App() {
  // State untuk data user yang login
  const [currentUser] = useState({
    name: 'Admin',
    avatar: './src/assets/profil.webp',
  });

  // State untuk data users
  const [users, setUsers] = useState([
    {
      id: 1,
      name: 'Ahmad Rizki',
      email: 'ahmad@example.com',
      role: 'Admin',
      avatar: './src/assets/profil.webp',
      isActive: true
    },
    {
      id: 2,
      name: 'Sari Dewi',
      email: 'sari@example.com',
      role: 'User',
      avatar: './src/assets/profil.webp',
      isActive: false
    },
    {
      id: 3,
      name: 'Budi Santoso',
      email: 'budi@example.com',
      role: 'Moderator',
      avatar: './src/assets/profil.webp',
      isActive: true
    }
  ]);

  // State untuk data products
  const [products, setProducts] = useState([
    {
      id: 1,
      name: 'Guitar E',
      price: 5500000,
      category: 'Electronics',
      image: './src/assets/gitar.jpg',
      stock: 5
    },
    {
      id: 2,
      name: 'Meja Belajar',
      price: 420000,
      category: 'Perabotan',
      image: './src/assets/meja.jpg',
      stock: 0
    },
    {
      id: 3,
      name: 'Key',
      price: 750000,
      category: 'Elektronik',
      image: './src/assets/key.webp',
      stock: 11
    },
    {
      id: 4,
      name: 'Buku',
      price: 350000,
      category: 'alat tulis',
      image: './src/assets/buku.jpg',
      stock: 15
    }
  ]);

  // Handler functions
  const handleEditUser = (userId) => {
    alert(`Edit user dengan ID: ${userId}`);
  };

  const handleDeleteUser = (userId) => {
    setUsers(users.filter(user => user.id !== userId));
  };

  const handleAddToCart = (product) => {
    alert(`Menambahkan ${product.name} ke keranjang`);
  };

  const handleAddNewUser = () => {
    const newUser = {
      id: users.length + 1,
      name: `User Baru ${users.length + 1}`,
      email: `user${users.length + 1}@example.com`,
      role: 'User',
      avatar: './src/assets/Profil.webp',
      isActive: true
    };
    setUsers([...users, newUser]);
  };

  const handleAddNewProduct = () => {
    const newProduct = {
      id: products.length + 1,
      name: `Produk Baru ${products.length + 1}`,
      price: Math.floor(Math.random() * 1000000) + 100000,
      category: 'Other',
      image: './others.png',
      stock: Math.floor(Math.random() * 20)
    };
    setProducts([...products, newProduct]);
  };

  return (
    <div className="App">
      {/* Header Component dengan props */}
      <Header
        title="Demo Komponen React dengan Props"
        subtitle="Pemrograman Web Modern - Pertemuan 3"
        user={currentUser}
      />

      <main className="App-main">
        {/* Section Users */}
        <section className="section">
          <div className="section-header">
            <h2>Manajemen Pengguna ({users.length} users)</h2>
            <Button
              variant="success"
              onClick={handleAddNewUser}
            >
              + Tambah User
            </Button>
          </div>
          
          <div className="users-grid">
            {users.map((user) => (
              <UserCard
                key={user.id}
                user={user}
                onEdit={handleEditUser}
                onDelete={handleDeleteUser}
              />
            ))}
          </div>
        </section>

        {/* Section Products */}
        <section className="section">
          <div className="section-header">
            <h2>Katalog Produk</h2>
            <Button
              variant="primary"
              onClick={handleAddNewProduct}
            >
              + Tambah Produk
            </Button>
          </div>
          <ProductList
            products={products}
            onAddToCart={handleAddToCart}
          />
        </section>
      </main>
    </div>
  );
}

export default App;
