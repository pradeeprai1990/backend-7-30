import axios from "axios";
import React, { useState, useRef, useEffect } from "react";
import { useParams } from "react-router";

function AddProductForm() {
  // State for image uploads
  // const [productImage, setProductImage] = useState(null);
  // const [bulkImage, setBulkImage] = useState(null);
  // const [galleryImages, setGalleryImages] = useState([]); // Array for multiple gallery images

  // const productImageRef = useRef(null);
  // const bulkImageRef = useRef(null);
  // const galleryImagesRef = useRef(null);

  // State for form fields
  // const [productName, setProductName] = useState("");
  // const [parentCategory, setParentCategory] = useState("");
  // const [subCategory, setSubCategory] = useState("");
  // const [material, setMaterial] = useState("");
  // const [color, setColor] = useState("");
  // const [productType, setProductType] = useState("");
  // const [isBestSelling, setIsBestSelling] = useState("");
  // const [isUpSell, setIsUpSell] = useState("");
  // const [actualPrice, setActualPrice] = useState("");
  // const [salePrice, setSalePrice] = useState("");
  // const [totalInStocks, setTotalInStocks] = useState("");
  // const [order, setOrder] = useState("");
  // const [description, setDescription] = useState("");

  // --- Generic Drag and Drop / File Input Handlers ---
  // const handleDragOver = (event) => {
  //   event.preventDefault();
  //   event.stopPropagation();
  //   event.currentTarget.classList.add("border-blue-500", "bg-blue-50");
  // };

  // const handleDragLeave = (event) => {
  //   event.preventDefault();
  //   event.stopPropagation();
  //   event.currentTarget.classList.remove("border-blue-500", "bg-blue-50");
  // };

  // const handleDrop = (event, setter, isMultiple = false) => {
  //   event.preventDefault();
  //   event.stopPropagation();
  //   event.currentTarget.classList.remove("border-blue-500", "bg-blue-50");

  //   const files = event.dataTransfer.files;
  //   if (files && files.length > 0) {
  //     if (isMultiple) {
  //       const imageFiles = Array.from(files).filter((file) =>
  //         file.type.startsWith("image/"),
  //       );
  //       setter((prev) => [...prev, ...imageFiles]);
  //     } else {
  //       if (files[0].type.startsWith("image/")) {
  //         setter(files[0]);
  //       } else {
  //         alert("Please upload an image file (e.g., .jpg, .png, .gif).");
  //       }
  //     }
  //   }
  // };

  // const handleFileChange = (event, setter, isMultiple = false) => {
  //   const files = event.target.files;
  //   if (files && files.length > 0) {
  //     if (isMultiple) {
  //       const imageFiles = Array.from(files).filter((file) =>
  //         file.type.startsWith("image/"),
  //       );
  //       setter((prev) => [...prev, ...imageFiles]);
  //     } else {
  //       if (files[0].type.startsWith("image/")) {
  //         setter(files[0]);
  //       } else {
  //         alert("Please upload an image file (e.g., .jpg, .png, .gif).");
  //       }
  //     }
  //   }
  // };

  // const getPreviewUrl = (file) => (file ? URL.createObjectURL(file) : null);

  // --- Form Submission ---
 let defPreviewImage='https://upload.wikimedia.org/wikipedia/commons/thumb/d/dc/No_Preview_image_2.png/1280px-No_Preview_image_2.png?_=20200726064257'
  let [previewImage,setPreviewImage]=useState(defPreviewImage)
  let [previewBack,setPreviewBackImage]=useState(defPreviewImage)
  let [galleryPreview,setGalleryPreview]=useState([defPreviewImage])



  const handleSubmit = async (event) => {
    event.preventDefault();

    // Build FormData
    const formData = new FormData();
  };

  let apiBaseUrl = import.meta.env.VITE_APIBASEURL;

  let [parent, setParent] = useState([]);
  let [subCategoryData, setSubCategoryData] = useState([]);
  let [subsubCategoryData, setsubSubCategoryData] = useState([]);
  let [materials, setMaterials] = useState([]);
  let [colors, setColors] = useState([]);

  let getColors = () => {
    axios
      .get(`${apiBaseUrl}product/colors`)
      .then((res) => res.data)
      .then((finalRes) => {
        setColors(finalRes.data); // [{…}, {…}, {…}, {…}, {…}]
      });
  };

  let getMaterials = () => {
    axios
      .get(`${apiBaseUrl}product/materials`)
      .then((res) => res.data)
      .then((finalRes) => {
        setMaterials(finalRes.data); // [{…}, {…}, {…}, {…}, {…}]
      });
  };

  let getParentCategory = () => {
    axios
      .get(`${apiBaseUrl}product/parent`)
      .then((res) => res.data)
      .then((finalRes) => {
        setParent(finalRes.data); // [{…}, {…}, {…}, {…}, {…}]
      });
  };

  let getSubCategory = (parentId) => {
    axios
      .get(`${apiBaseUrl}product/subcategory/${parentId}`)
      .then((res) => res.data)
      .then((finalRes) => {
        setSubCategoryData(finalRes.data); // [{},{}]
      });
  };

  let getsubSubCategory = (parentId) => {
    axios
      .get(`${apiBaseUrl}product/subsubcategory/${parentId}`)
      .then((res) => res.data)
      .then((finalRes) => {
        setsubSubCategoryData(finalRes.data); // [{},{}]
      });
  };

  useEffect(() => {
    getParentCategory();
    getColors();
    getMaterials();
  }, []);

  let saveProduct = (event) => {
    event.preventDefault();
    let formData = new FormData(event.target);
    axios
      .post(`${apiBaseUrl}product/create`, formData)
      .then((res) => res.data)
      .then((finalRes) => {
        console.log(finalRes);
      });
  };

  let [data, setData] = useState([]);
  let [gallery, setGallery] = useState([]);
  let [path, setPath] = useState("");
   let { id } = useParams();

  useEffect(() => {
    if (id) {
      axios
        .get(`${apiBaseUrl}product/details/${id}`)
        .then((res) => res.data)
        .then((finalRes) => {
          if (finalRes.status) {
            setData(finalRes.data);
            setGallery(finalRes.data.gallery);
            setPath(finalRes.path); //http://localhost:8000/uploads/category/

            getSubCategory(finalRes.data.parent._id)

            getsubSubCategory(finalRes.data.subCategory._id)

            setPreviewImage(finalRes.path+finalRes.data.image)
            setPreviewBackImage(finalRes.path+finalRes.data.backImage)

           let finalGalArray=  finalRes.data.gallery.map((imageName)=>finalRes.path+imageName)

            setGalleryPreview(finalGalArray)

          }
        });
    }
    else{
      setData(null)
      setGallery([])
       setPath('');
       setPreviewImage(defPreviewImage)
       setPreviewBackImage(defPreviewImage)
       setGalleryPreview([defPreviewImage])

    }
  }, [id]);

  // Helper for generic drag-drop section
  const DragDropArea = ({
    label,
    file,
    setter,
    inputRef,
    isMultiple = false,
    files = [],
    name,
  }) => (
    <div className="flex flex-col space-y-2">
      <label className="text-gray-700 font-medium">{label}</label>
      <div
        className="flex flex-col items-center justify-center h-40 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 transition-colors duration-200"
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={(e) => handleDrop(e, setter, isMultiple)}
        onClick={() => inputRef.current.click()}
      >
        <input
          type="file"
          ref={inputRef}
          name={name}
          className="hidden"
          accept="image/*"
          onChange={(e) => handleFileChange(e, setter, isMultiple)}
        />
        {isMultiple && files.length > 0 ? (
          <div className="flex flex-wrap justify-center p-2">
            {files.map((f, index) => (
              <img
                key={index}
                src={getPreviewUrl(f)}
                alt={`Preview ${index}`}
                className="h-16 w-16 object-contain m-1 rounded"
              />
            ))}
            <p className="mt-2 text-sm text-gray-500">+{files.length} images</p>
          </div>
        ) : file && !isMultiple ? (
          <img
            src={getPreviewUrl(file)}
            alt="Preview"
            className="max-h-full max-w-full object-contain p-2"
          />
        ) : (
          <>
            <svg
              className="w-10 h-10 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
              ></path>
            </svg>
            <p className="mt-2 text-sm text-gray-500">Drag and drop</p>
          </>
        )}
      </div>
    </div>
  );

  return (
    <div className="bg-white p-6 rounded-lg shadow-md max-w-7xl mx-auto my-8">
      {/* Header */}
      <div className="mb-6 pb-4 border-b border-gray-200">
        <h2 className="text-2xl font-semibold text-gray-800">Add Product</h2>
      </div>

      {/* IMPORTANT: action, method and encType provided for backend/native submit support.
          If you rely on JavaScript fetch, fetch will use the same endpoint (event.target.action). */}
      <form onSubmit={saveProduct}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column: Image Uploads */}
          <div className="col-span-1 flex flex-col space-y-6">
            Front Image
            <div>
              <img src={previewImage} width={100} alt="" />
            </div>

            <input 
            onChange={(event)=>{
             setPreviewImage(URL.createObjectURL(event.target.files[0]))
              
            }}
            type="file" name="image" />

             Front Image
            <div>
              <img src={previewBack} width={100} alt="" />
            </div>

            <input
              onChange={(event)=>{
             setPreviewBackImage(URL.createObjectURL(event.target.files[0]))
              
            }}
            
            type="file" name="backImage" />

             <div>
             {
              galleryPreview.map((path)=>{
                return(
                 
                  <img src={path} width={100} alt="" />
               
                )
              })
             }
              
            </div>


            <input type="file" onChange={(event)=>{

              console.log(event.target.files);
                  let myArray=[]
              for(let key in event.target.files){

              
                if(key!="length" && key!="item"){
                    myArray.push(URL.createObjectURL(event.target.files[key]))
                }
                
             
                
                
                // let path=URL.createObjectURL(event.target.files[key])
                // console.log(path);
                
                // 
                 
                  
              }

              setGalleryPreview(myArray);
              
            }}  multiple name="gallery" />

            

            {/* <DragDropArea
              label="Product Image"
              file={productImage}
              setter={setProductImage}
              inputRef={productImageRef}
              name="image"
            />
            <DragDropArea
              label="Bulk Image"
              file={bulkImage}
              setter={setBulkImage}
              inputRef={bulkImageRef}
              name="backImage"
            />
            <DragDropArea
              label="Gallery Image"
              files={galleryImages}
              setter={setGalleryImages}
              inputRef={galleryImagesRef}
              isMultiple={true}
              name="gallery"
            /> */}
          </div>

          {/* Right Columns: Form Fields */}
          <div className="col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Product Name */}
            <div>
              <label
                htmlFor="productName"
                className="text-gray-700 font-medium block mb-1"
              >
                Product Name
              </label>
              <input
                type="text"
                id="productName"
                name="name"
                defaultValue={data?.name}
                placeholder="Product Name"
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              
              />
            </div>

            {/* Select Parent Category */}
           
            <div>
              <label
                htmlFor="parentCategory"
                className="text-gray-700 font-medium block mb-1"
              >
                Select Parent Category
              </label>
              <select
                id="parentCategory"
                name="parent"
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
               
                onChange={(e) => {
                  getSubCategory(e.target.value);
                }}
              >
                <option value="">Nothing Selected</option>
                {parent.map((obj, index) => {
                  return <option selected={data?.parent?._id==obj._id} value={obj._id}>{obj.name}</option>;
                })}
              </select>
            </div>

            {/* Select Sub Category */}
            <div>
              <label
                htmlFor="subCategory"
                className="text-gray-700 font-medium block mb-1"
              >
                Select Sub Category
              </label>
              <select
                id="subCategory"
                name="subCategory"
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              
                onChange={(e) => {
                  getsubSubCategory(e.target.value);
                }}
              >
                <option value="">Select Sub Category</option>
                {subCategoryData.map((obj, index) => {
                  return <option selected={data?.subCategory?._id==obj._id} value={obj._id}>{obj.name}</option>;
                })}
              </select>
            </div>
            {/* Select Sub Sub Category */}
            <div>
              <label
                htmlFor="subCategory"
                className="text-gray-700 font-medium block mb-1"
              >
                Select Sub Sub Category
              </label>
              <select
                id="subCategory"
                name="subsubCategory"
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              >
                <option value="">Select Sub Category</option>
                {subsubCategoryData.map((obj, index) => {
                  return <option selected={data?.subsubCategory?._id} value={obj._id}>{obj.name}</option>;
                })}
              </select>
            </div>

            {/* Select Material */}
            <div>
              <label
                htmlFor="material"
                className="text-gray-700 font-medium block mb-1"
              >
                Select Material
              </label>
              <select
                id="material"
                name="material[]"
                multiple
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              >
                <option value="">Nothing Selected</option>
                {materials.map((obj, index) => {
                  return <option 
                   selected={data?.material?.find((materialObj)=>materialObj._id==obj._id)}
                  
                  value={obj._id}>{obj.name}</option>;
                })}
              </select>
            </div>

            {/* Select Color */}
            <div>
              <label
                htmlFor="color"
                className="text-gray-700 font-medium block mb-1"
              >
                Select Color
              </label>
              <select
                id="color"
                name="colors[]"
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                multiple
              >
                <option value="">Nothing Selected</option>
                {colors.map((obj, index) => {
                  return <option
                  selected={data?.colors?.find((colorObj)=>colorObj._id==obj._id)}
                  
                  value={obj._id}>{obj.name}</option>;
                })}
              </select>
            </div>

            {/* Select Product Type */}
            <div>
              <label
                htmlFor="productType"
                className="text-gray-700 font-medium block mb-1"
              >
                Select Product Type
              </label>
              <select
                id="productType"
                name="productType"
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
               
              >
                <option value="">Nothing Selected</option>
                <option selected={data?.productType=="Featured"} value="Featured">Featured</option>
                <option  selected={data?.productType=="New Arrivals"} value="New Arrivals">New Arrivals</option>
                <option  selected={data?.productType=="On Sale"}  value="On Sale">On Sale</option>
              </select>
            </div>

            {/* Is Best Selling */}
            <div>
              <label
                htmlFor="isBestSelling"
                className="text-gray-700 font-medium block mb-1"
              >
                Is Best Selling
              </label>
              <select
                id="isBestSelling"
                name="bestSelling"
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              
              >
                <option value="">Nothing Selected</option>
                <option value="1"  selected={data?.bestSelling==true}>Yes</option>
                <option value="0"  selected={data?.bestSelling==false}>No</option>
              </select>
            </div>

            {/* Is UpSell */}
            <div>
              <label
                htmlFor="isUpSell"
                className="text-gray-700 font-medium block mb-1"
              >
                Is UpSell
              </label>
              <select
                id="isUpSell"
                name="upSell"
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                
               
              >
                <option value="">Nothing Selected</option>
                <option value="1" selected={data?.upSell==true}>Yes</option>
                <option value="0" selected={data?.upSell==false}>No</option>
              </select>
            </div>

            {/* Actual Price */}
            <div>
              <label
                htmlFor="actualPrice"
                className="text-gray-700 font-medium block mb-1"
              >
                Actual Price
              </label>
              <input
                type="number"
                id="price"
                name="price"
                defaultValue={data?.price}
                placeholder="Actual Price"
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
               
               
              />
            </div>

            {/* Sale Price */}
            <div>
              <label
                htmlFor="salePrice"
                className="text-gray-700 font-medium block mb-1"
              >
                Sale Price
              </label>
              <input
                type="number"
                id="salePrice"
                name="salePrice"
                 defaultValue={data?.salePrice}
                placeholder="Sale Price"
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
               
               
              />
            </div>

            {/* Total In Stocks */}
            <div>
              <label
                htmlFor="totalInStocks"
                className="text-gray-700 font-medium block mb-1"
              >
                Total In Stocks
              </label>
              <input
                type="number"
                id="totalInStocks"
                name="stock"
                 defaultValue={data?.stock}
                placeholder="Total In Stocks"
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
               
              
              />
            </div>

            {/* Order */}
            <div>
              <label
                htmlFor="order"
                className="text-gray-700 font-medium block mb-1"
              >
                Order
              </label>
              <input
                type="number"
                id="order"
                name="order"
                 defaultValue={data?.order}
                placeholder="Order"
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
               
              />
            </div>
          </div>
        </div>

        {/* Description Section */}
        <div className="mt-6">
          <label
            htmlFor="description"
            className="text-gray-700 font-medium block mb-1"
          >
            Description
          </label>
          <div className="border border-gray-300 rounded-md overflow-hidden">
            {/* Rich Text Editor Toolbar (Simulated) */}
         
            {/* Textarea for Description */}
            <textarea
              id="description"
              name="description"
              rows="8"
                defaultValue={data?.description}
              placeholder="Product Description"
              className="w-full p-3 resize-y focus:outline-none"
             
            ></textarea>
          </div>
        </div>

        {/* Create Product Button */}
        <div className="mt-8">
          <button
            type="submit"
            className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-md shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors duration-200"
          >
            Create Product
          </button>
        </div>
      </form>
    </div>
  );
}

export default AddProductForm;
