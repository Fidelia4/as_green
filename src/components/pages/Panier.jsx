import React, { useState, useEffect } from "react";
import produitImg from "../../assets/produit.png";
import rondIcon from "../../assets/rond.png";
import { Trash2 } from "lucide-react";
// import Navbar from '../../Navbar';
// import Footer from '../../Footer';

const Panier = () => {
  const [cartItems, setCartItems] = useState([
    { id: 1, name: "Jus sachet 200ml", price: 400, quantity: 2, checked: true },
    {
      id: 2,
      name: "Jus sachet 200ml",
      price: 400,
      quantity: 1,
      checked: false,
    },
    { id: 3, name: "Sachet 200ml", price: 400, quantity: 7, checked: false },
  ]);

  const [deliveryInfo, setDeliveryInfo] = useState({
    nom: "",
    prenom: "",
    email: "",
    telephone: "",
    ville: "",
    pays: "",
  });

  const [allChecked, setAllChecked] = useState(false);

  useEffect(() => {
    if (cartItems.length > 0) {
      setAllChecked(cartItems.every((item) => item.checked));
    } else {
      setAllChecked(false);
    }
  }, [cartItems]);

  const handleQuantityChange = (id, delta) => {
    setCartItems(
      cartItems.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + delta) }
          : item
      )
    );
  };

  const handleCheckboxChange = (id) => {
    setCartItems(
      cartItems.map((item) =>
        item.id === id ? { ...item, checked: !item.checked } : item
      )
    );
  };

  const handleSelectAll = () => {
    const newAllChecked = !allChecked;
    setAllChecked(newAllChecked);
    setCartItems(
      cartItems.map((item) => ({ ...item, checked: newAllChecked }))
    );
  };

  const handleDeleteItem = (id) => {
    setCartItems(cartItems.filter((item) => item.id !== id));
  };

  const handleEmptyCart = () => {
    setCartItems([]);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setDeliveryInfo((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <>
      {/* <Navbar /> */}
      <div>
        <div className="p-4 md:p-8 w-full min-h-screen ">
          <div className="flex justify-between items-start mb-4">
            <div>
              <div className="w-[253px] border-b-[10px] border-[#789103] pb-2">
                <h2 className="text-4xl font-bold text-[#222222] ">
                  Mon panier ({cartItems.length})
                </h2>
              </div>
              <button
                onClick={handleEmptyCart}
                className="!bg-[#78910333] !text-[#789103] font-semibold text-sm px-4 py-2 rounded-full h-9 w-auto flex items-center justify-center gap-2 mt-4"
                disabled={cartItems.length === 0}
              >
                <Trash2 className="w-4 h-4" />
                <span>Vider le panier</span>
              </button>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row gap-8">
            <div className="w-full lg:w-2/3 !bg-white p-6 rounded-lg">
              <table className="w-full">
                <thead>
                  <tr className="text-left text-lg font-semibold text-gray-600">
                    <th className="p-3">
                      <input
                        type="checkbox"
                        checked={allChecked}
                        onChange={handleSelectAll}
                        className="h-5 w-5 rounded border-gray-400 !text-[#247017] !focus:ring-[#247017] !bg-white"
                      />
                    </th>
                    <th className="p-3">Produit</th>
                    <th className="p-3 text-center">Quantité</th>
                    <th className="p-3 text-center">Prix</th>
                    <th className="p-3"></th>
                  </tr>
                </thead>
                <tbody>
                  {cartItems.map((item, index) => (
                    <tr
                      key={item.id}
                      className={`align-middle ${
                        index < cartItems.length - 1
                          ? "border-b border-[#E5E5E5]"
                          : ""
                      }`}
                    >
                      <td className="p-3  ">
                        <input
                          type="checkbox"
                          checked={item.checked}
                          onChange={() => handleCheckboxChange(item.id)}
                          className="h-5 w-5 rounded border-gray-400 text-[#247017] focus:ring-[#247017] !bg-[#fffffff] "
                        />
                      </td>
                      <td className="p-3">
                        <div className="flex items-center">
                          <img
                            src={produitImg}
                            alt={item.name}
                            className="w-16 h-16 mr-4"
                          />
                          <div>
                            <span className="font-semibold text-gray-800">
                              {item.name}
                            </span>
                            <br />
                            <span className="text-gray-500">
                              {item.price} XOF
                            </span>
                          </div>
                        </div>
                      </td>
                      <td className="p-3">
                        <div className="flex items-center justify-center gap-4 !bg-[#F3F9F2] w-fit px-3 py-2 rounded-full">
                          <span
                            onClick={() => handleQuantityChange(item.id, -1)}
                            className="!text-[#247017] font-extrabold w-5 h-5 flex items-center justify-center bg-cover bg-center"
                            style={{ backgroundImage: `url(${rondIcon})` }}
                          >
                            -
                          </span>
                          <span className="font-extrabold text-sm !text-[#247017]">
                            {item.quantity}
                          </span>
                          <span
                            onClick={() => handleQuantityChange(item.id, 1)}
                            className="!text-[#247017]  font-extrabold w-5 h-5 flex items-center justify-center bg-cover bg-center"
                            style={{
                              backgroundImage: `url(${rondIcon})`,
                              filter: "hue-rotate(45deg) brightness(1.5)",
                            }}
                          >
                            +
                          </span>
                        </div>
                      </td>
                      <td className="p-3 text-center font-extrabold text-base !text-[#1D1D1D]">
                        {item.price * item.quantity} XOF
                      </td>
                      <td className="p-3">
                        <button
                          onClick={() => handleDeleteItem(item.id)}
                          className="!bg-[#FF543E1A] p-3  items-center justify-center rounded-full "
                        >
                          <Trash2 className="w-5 h-5 ! text-[#FF543E] " />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="w-full lg:w-[544px]">
              <div className="!bg-white/80 backdrop-blur-sm p-6 rounded-lg h-full flex flex-col gap-5">
                <h3 className="font-bold mb-2 text-[#247017] ">
                  Informations de livraison
                </h3>
                <p className="text-sm mb-4 text-[#535862] ">
                  Les informations saisies ici permettent d’assurer la livraison
                </p>
                <div className="space-y-4 flex-grow">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-[#414651] ">Nom*</label>
                      <input
                        type="text"
                        name="nom"
                        placeholder="nom "
                        value={deliveryInfo.nom}
                        onChange={handleInputChange}
                        className="w-full p-2 border text-[#535862] rounded border-[#D5D7DA] "
                      />
                    </div>
                    <div>
                      <label className="text-[#414651] ">Prénom*</label>
                      <input
                        type="text"
                        name="prenom"
                        placeholder="prénom "
                        value={deliveryInfo.prenom}
                        onChange={handleInputChange}
                        className="w-full p-2 border text-[#535862] rounded border-[#D5D7DA]"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-[#414651] ">Email*</label>
                    <input
                      type="email"
                      name="email"
                      placeholder="email "
                      value={deliveryInfo.email}
                      onChange={handleInputChange}
                      className="w-full p-2 border rounded text-[#535862] border-[#D5D7DA]"
                    />
                  </div>
                  <div>
                    <label className="text-[#414651] ">Téléphone*</label>
                    <input
                      type="tel"
                      name="telephone"
                      placeholder=" téléphone "
                      value={deliveryInfo.telephone}
                      onChange={handleInputChange}
                      className="w-full p-2 border rounded text-[#535862] border-[#D5D7DA]"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-[#414651] ">Ville*</label>
                      <input
                        type="text"
                        name="ville"
                        placeholder=" ville"
                        value={deliveryInfo.ville}
                        onChange={handleInputChange}
                        className="w-full p-2 border rounded text-[#535862] border-[#D5D7DA]"
                      />
                    </div>
                    <div>
                      <label className="text-[#414651] ">Pays*</label>
                      <input
                        type="text"
                        name="pays"
                        placeholder=" pays "
                        value={deliveryInfo.pays}
                        onChange={handleInputChange}
                        className="w-full p-2 border rounded text-[#535862] border-[#D5D7DA]"
                      />
                    </div>
                  </div>
                </div>
                <button className="!bg-[#247017] !text-white w-full py-3 mt-auto rounded-lg font-bold">
                  Procéder au paiement
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* <Footer /> */}
    </>
  );
};

export default Panier;
