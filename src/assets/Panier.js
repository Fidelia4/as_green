import React, { useState } from 'react';
import Navbar from '../../Navbar'; // Assuming Navbar path
import Footer from '../../Footer'; // Assuming Footer path

const Panier = () => {
  const [cartItems] = useState([
    { id: 1, name: 'Jus sachet 200ml', price: 400, quantity: 2, checked: true },
    { id: 2, name: 'Jus sachet 200ml', price: 400, quantity: 1, checked: false },
    { id: 3, name: 'Sachet 200ml', price: 400, quantity: 7, checked: false },
  ]);

  const [deliveryInfo, setDeliveryInfo] = useState({
    nom: '', prenom: '', email: '', telephone: '', ville: '', pays: ''
  });

  const handleQuantityChange = (id, delta) => {
    // Handle quantity change logic here
  };

  const handleCheckboxChange = (id) => {
    // Handle checkbox change logic here
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setDeliveryInfo(prev => ({ ...prev, [name]: value }));
  };

  return (
    <>
      <Navbar />
      <div className="container mx-auto p-4">
        <h2 className="text-2xl font-bold mb-4">Mon panier (3)</h2>
        <button className="bg-green-500 text-white px-4 py-2 mb-4">Voir le panier</button>
        <div className="flex flex-col md:flex-row gap-4">
          <div className="w-full md:w-2/3">
            <table className="w-full">
              <thead>
                <tr>
                  <th></th>
                  <th>Produit</th>
                  <th>Quantité</th>
                  <th>Prix</th>
                </tr>
              </thead>
              <tbody>
                {cartItems.map(item => (
                  <tr key={item.id} className="border-t">
                    <td><input type="checkbox" checked={item.checked} onChange={() => handleCheckboxChange(item.id)} /></td>
                    <td>
                      <div className="flex items-center">
                        <img src="/path-to-image.jpg" alt={item.name} className="w-12 h-12 mr-2" />
                        <span>{item.name} <br /> {item.price} XOF</span>
                      </div>
                    </td>
                    <td>
                      <div className="flex items-center">
                        <button onClick={() => handleQuantityChange(item.id, -1)} className="bg-gray-200 px-2">-</button>
                        <span className="mx-2">{item.quantity}</span>
                        <button onClick={() => handleQuantityChange(item.id, 1)} className="bg-gray-200 px-2">+</button>
                      </div>
                    </td>
                    <td>{item.price * item.quantity} XOF</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="w-full md:w-1/3">
            <div className="bg-green-100 p-4 rounded">
              <h3 className="font-bold mb-2">Informations de livraison</h3>
              <p className="text-sm mb-2">Les informations saisies ici permettent d’assurer la livraison</p>
              <div className="space-y-2">
                <div>
                  <label>Nom*</label>
                  <input type="text" name="nom" value={deliveryInfo.nom} onChange={handleInputChange} className="w-full p-2 border" />
                </div>
                <div>
                  <label>Prénom*</label>
                  <input type="text" name="prenom" value={deliveryInfo.prenom} onChange={handleInputChange} className="w-full p-2 border" />
                </div>
                <div>
                  <label>Email*</label>
                  <input type="email" name="email" value={deliveryInfo.email} onChange={handleInputChange} className="w-full p-2 border" />
                </div>
                <div>
                  <label>Téléphone*</label>
                  <input type="tel" name="telephone" value={deliveryInfo.telephone} onChange={handleInputChange} className="w-full p-2 border" />
                </div>
                <div>
                  <label>Ville*</label>
                  <input type="text" name="ville" value={deliveryInfo.ville} onChange={handleInputChange} className="w-full p-2 border" />
                </div>
                <div>
                  <label>Pays*</label>
                  <input type="text" name="pays" value={deliveryInfo.pays} onChange={handleInputChange} className="w-full p-2 border" />
                </div>
                <button className="bg-green-500 text-white w-full py-2 mt-4">Procéder au paiement</button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Panier;