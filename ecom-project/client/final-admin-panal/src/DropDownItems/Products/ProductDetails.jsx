import axios from "axios";
import React, { useEffect, useState } from "react";
import { IoPencil, IoTrash, IoArrowBack } from "react-icons/io5";
import { Link, useParams } from "react-router";

export default function ProductDetails() {
  let { id } = useParams();
  let [data, setData] = useState([]);
  let [gallery, setGallery] = useState([]);
  let apiBaseUrl = import.meta.env.VITE_APIBASEURL;
  let [path, setPath] = useState("");
  useEffect(() => {
    if (id) {
      axios
        .get(`${apiBaseUrl}product/details/${id}`)
        .then((res) => res.data)
        .then((finalRes) => {
          if (finalRes.status) {
            setData(finalRes.data);
            setGallery(finalRes.data.gallery)
            setPath(finalRes.path); //http://localhost:8000/uploads/category/
          }
        });
    }
  }, [id]);
  //id = 6a60dbace6e652d392b4bac5
  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      {/* Header Section */}
      {data && (
        <div>
          <div className="mb-6 pb-4 border-b border-gray-200 flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-semibold text-gray-800">
                Product Details
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                Home / Products / Product Details
              </p>
            </div>
            <div className="flex items-center space-x-2">
              <Link to="/view-product">
                <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 transition-colors duration-200">
                  <IoArrowBack className="text-lg" />
                  Back
                </button>
              </Link>
              <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-yellow-600 rounded-md hover:bg-yellow-700 transition-colors duration-200">
                <IoPencil className="text-lg" />
                Edit
              </button>
              <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-md hover:bg-red-700 transition-colors duration-200">
                <IoTrash className="text-lg" />
                Delete
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column - Images */}
            <div className="lg:col-span-1">
              {/* Main Image */}
              <div className="border border-gray-200 rounded-lg overflow-hidden">
                <img
                  src={path+data.image}
                  alt="Product front"
                  className="w-full h-80 object-cover"
                />
              </div>

              {/* Front / Back */}
              <div className="mt-4 grid grid-cols-2 gap-3">
                <div>
                  <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">
                    Front Image
                  </p>
                  <img
                    src={path+data.image}
                    alt="Front thumbnail"
                    className="h-24 w-full object-cover rounded-md border border-gray-200"
                  />
                </div>
                <div>
                  <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">
                    Back Image
                  </p>
                  <img
                    src={path+data.backImage}
                    alt="Back thumbnail"
                    className="h-24 w-full object-cover rounded-md border border-gray-200"
                  />
                </div>
              </div>

              {/* Gallery */}
              <div className="mt-6">
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">
                  Gallery
                </p>
                <div className="grid grid-cols-4 gap-2">
                    {
                        data?.gallery?.map((src)=>{
                            return(
                                <img src={path+src}/>
                            )
                        })
                    
                    }
                 
                </div>
              </div>
            </div>

            {/* Right Column - Info */}
            <div className="lg:col-span-2">
              {/* Name + Status */}
              <div className="flex items-start justify-between">
                <h3 className="text-xl font-semibold text-gray-800">
                  {data.name}
                </h3>
                <span className="px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                  Active
                </span>
              </div>

              {/* Price Row */}
              <div className="mt-4 flex items-center gap-4">
                <span className="text-2xl font-bold text-gray-900">₹ 799</span>
                <span className="text-lg text-gray-400 line-through">
                  ₹ {data.price}
                </span>
                <span className="px-2 py-1 text-xs font-semibold rounded-md bg-red-100 text-red-800">
                  38% OFF
                </span>
              </div>

              {/* Quick Stats */}
              <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Price
                  </p>
                  <p className="mt-1 text-lg font-semibold text-gray-900">
                    ₹ 1299
                  </p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Sale Price
                  </p>
                  <p className="mt-1 text-lg font-semibold text-gray-900">
                    ₹ 799
                  </p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Stock
                  </p>
                  <p className="mt-1 text-lg font-semibold text-gray-900">
                    125
                  </p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Order
                  </p>
                  <p className="mt-1 text-lg font-semibold text-gray-900">3</p>
                </div>
              </div>

              {/* Categories */}
              <div className="mt-6 pt-6 border-t border-gray-200">
                <h4 className="text-sm font-semibold text-gray-800 uppercase tracking-wider mb-4">
                  Category Details
                </h4>
                <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <dt className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Parent Category
                    </dt>
                    <dd className="mt-1 text-sm text-gray-900">Men</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Sub Category
                    </dt>
                    <dd className="mt-1 text-sm text-gray-900">Topwear</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Sub Sub Category
                    </dt>
                    <dd className="mt-1 text-sm text-gray-900">T-Shirts</dd>
                  </div>
                </dl>
              </div>

              {/* Attributes */}
              <div className="mt-6 pt-6 border-t border-gray-200">
                <h4 className="text-sm font-semibold text-gray-800 uppercase tracking-wider mb-4">
                  Attributes
                </h4>

                {/* Colors */}
                <div className="mb-4">
                  <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">
                    Colors
                  </p>
                  <div className="flex flex-wrap items-center gap-2">
                    {["Red", "Blue", "Black", "White"].map((color) => (
                      <span
                        key={color}
                        className="px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800"
                      >
                        {color}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Material */}
                <div>
                  <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">
                    Material
                  </p>
                  <div className="flex flex-wrap items-center gap-2">
                    {["Cotton", "Polyester"].map((material) => (
                      <span
                        key={material}
                        className="px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-purple-100 text-purple-800"
                      >
                        {material}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Flags */}
              <div className="mt-6 pt-6 border-t border-gray-200">
                <h4 className="text-sm font-semibold text-gray-800 uppercase tracking-wider mb-4">
                  Product Settings
                </h4>
                <dl className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div>
                    <dt className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Product Type
                    </dt>
                    <dd className="mt-1">
                      <span className="px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-yellow-100 text-yellow-800">
                        Featured
                      </span>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Best Selling
                    </dt>
                    <dd className="mt-1">
                      <span className="px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                        Yes
                      </span>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Up Sell
                    </dt>
                    <dd className="mt-1">
                      <span className="px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-red-100 text-red-800">
                        No
                      </span>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Created Date
                    </dt>
                    <dd className="mt-1 text-sm text-gray-900">22 Jul 2026</dd>
                  </div>
                </dl>
              </div>

              {/* Description */}
              <div className="mt-6 pt-6 border-t border-gray-200">
                <h4 className="text-sm font-semibold text-gray-800 uppercase tracking-wider mb-4">
                  Description
                </h4>
                <p className="text-sm text-gray-500 leading-relaxed">
                  Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                  Quisquam voluptatum, quibusdam, quia, voluptate quod voluptas
                  quas exercitationem nostrum dolorum natus. Soft breathable
                  cotton fabric with a regular fit and round neck. Machine
                  washable and colour-fast for everyday wear.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
