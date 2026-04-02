import React, { useState, useEffect } from "react";

export default function Product1() {
  const [product, setProduct] = useState({
    name: "",
    price: "",
    image: "",
    category: ""
  });

  const [products, setProducts] = useState([]);
  const [editIndex, setEditIndex] = useState(null);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("");

  useEffect(() => {
    const oldData = JSON.parse(localStorage.getItem("products")) || [];
    setProducts(oldData);
  }, []);

  function handleChange(e) {
    const { name, value } = e.target;
    setProduct({ ...product, [name]: value });
  }

  function handleSubmit(e) {
    e.preventDefault();

    let updated;
    if (editIndex !== null) {
      updated = [...products];
      updated[editIndex] = product;
      setEditIndex(null);
    } else {
      updated = [...products, product];
    }

    setProducts(updated);
    localStorage.setItem("products", JSON.stringify(updated));

    setProduct({ name: "", price: "", image: "", category: "" });
  }

  function Delete(i) {
    let data = products.filter((_, index) => index !== i);
    setProducts(data);
    localStorage.setItem("products", JSON.stringify(data));
  }

  function Edit(i) {
    setProduct(products[i]);
    setEditIndex(i);
  }

  return (
    <div className="container py-5">

  
      <div className="card border-0 shadow-lg p-4 mb-5 rounded-4">
        <h3 className="text-center fw-bold mb-4 text-dark">
          {editIndex !== null ? "Edit Product" : "Add Product"}
        </h3>

        <form onSubmit={handleSubmit}>
          <div className="row g-3">

            <div className="col-md-6">
              <input
                type="text"
                name="name"
                className="form-control rounded-3"
                placeholder="Product Name"
                value={product.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-6">
              <input
                type="number"
                name="price"
                className="form-control rounded-3"
                placeholder="Price"
                value={product.price}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-6">
              <input
                type="text"
                name="image"
                className="form-control rounded-3"
                placeholder="Image URL"
                value={product.image}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-6">
              <input
                type="text"
                name="category"
                className="form-control rounded-3"
                placeholder="Category"
                value={product.category}
                onChange={handleChange}
              />
            </div>

            <div className="col-12">
              <button className="btn btn-dark w-100 rounded-3">
                {editIndex !== null ? "Update Product" : "Add Product"}
              </button>
            </div>

          </div>
        </form>
      </div>

     
      <div className="d-flex justify-content-between align-items-center mb-4">

        <input
          type="text"
          className="form-control w-50 px-3"
          placeholder=" Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="form-select w-25 "
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="">Sort By</option>
          <option value="low"> Low to High</option>
          <option value="high"> High to Low</option>
        </select>

      </div>
      <div className="row g-4">

        {products
          .filter(item =>
            item.name.toLowerCase().includes(search.toLowerCase())
          )
          .sort((a, b) => {
            if (sort === "low") return a.price - b.price;
            if (sort === "high") return b.price - a.price;
            return 0;
          })
          .map((item, i) => (

            <div className="col-lg-3 col-md-4 col-sm-6" key={i}>
              <div
                className="card border-0 shadow-sm h-100 rounded-4 overflow-hidden"
                style={{ transition: "0.3s" }}
              >
                <div className="bg-light text-center p-3">
                  <img
                    src={item.image}
                    alt=""
                    style={{
                      height: "160px",
                      objectFit: "contain",
                      transition: "0.3s"
                    }}
                    className="w-100 hover-zoom"
                  />
                </div>

                <div className="card-body text-center">
                  <h6 className="fw-bold">{item.name}</h6>

                  <p className="text-muted small mb-1">
                    {item.category}
                  </p>

                  <h5 className="text-success fw-bold">
                    ₹ {item.price}
                  </h5>
                </div>

                <div className="card-footer bg-white border-0 d-flex justify-content-between px-3 pb-3">

                  <button
                    className="btn btn-outline-danger btn-sm w-50 me-1"
                    onClick={() => Delete(i)}
                  >
                    Delete
                  </button>

                  <button
                    className="btn btn-outline-dark btn-sm w-50 ms-1"
                    onClick={() => Edit(i)}
                  >
                    Edit
                  </button>

                </div>

              </div>
            </div>

          ))}

      </div>

      <style>
        {`
          .card:hover {
            transform: translateY(-5px);
            box-shadow: 0 10px 25px rgba(0,0,0,0.1);
          }

          .card:hover img {
            transform: scale(1.1);
          }
        `}
      </style>

    </div>
  );
}