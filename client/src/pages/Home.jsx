import React, { useEffect, useState } from "react";
import { getProducts, createProduct, deleteProduct } from "../api/products";
import ProductForm from "../components/ProductForm";
import ProductCard from "../components/ProductCard";

export const Home = () => {
  const [products, setProducts] = useState([]);
  const [newProduct, setNewProduct] = useState({
    name: "",
    quantity: 0,
    price: 0,
    image: "",
  });

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = () => {
    getProducts().then((res) => setProducts(res.data));
  };

  const handleCreate = (e) => {
    e.preventDefault();
    createProduct(newProduct).then(() => {
      setNewProduct({ name: "", quantity: 0, price: 0, image: "" });
      loadProducts();
    });
  };

  const handleDelete = (id) => {
    deleteProduct(id).then(() => loadProducts());
  };

  return (
    <div className="m-8 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-center">Product Manager</h1>

      <div className="flex flex-col md:flex-row gap-8">
        <ProductForm
          product={newProduct}
          onChange={(e) =>
            setNewProduct({ ...newProduct, [e.target.name]: e.target.value })
          }
          onSubmit={handleCreate}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
        {products.map((p) => (
          <ProductCard key={p._id} product={p} onDelete={handleDelete} />
        ))}
      </div>
    </div>
  );
};

export default Home;
