import React, { useEffect, useState } from "react";
import { getProduct, updateProduct } from "../api/products";
import { useParams, useNavigate } from "react-router-dom";
import ProductForm from "../components/ProductForm";

const EditProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState({
    name: "",
    quantity: 0,
    price: 0,
    image: "",
  });

  useEffect(() => {
    getProduct(id).then((res) => setProduct(res.data));
  }, [id]);

  const handleUpdate = (e) => {
    e.preventDefault();
    updateProduct(id, product).then(() => navigate("/"));
  };

  return (
    <div className="p-8 flex flex-col gap-4 items-center">
      <a
        href="/"
        className="text-blue-300 hover:text-blue-400 underline self-start"
      >
        ← Back
      </a>

      <ProductForm
        product={product}
        onChange={(e) =>
          setProduct({ ...product, [e.target.name]: e.target.value })
        }
        onSubmit={handleUpdate}
      />
    </div>
  );
};

export default EditProduct;
