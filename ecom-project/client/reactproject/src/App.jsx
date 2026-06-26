import axios from 'axios'
import './App.css'

function App() {

  let apiBaseUrl=import.meta.env.VITE_APIBASEURL

  console.log(apiBaseUrl);
  
  let colorSave=(e)=>{
    e.preventDefault()
    let colorName=e.target.colorName.value
     let colorCode=e.target.colorCode.value
    let colorOrder=e.target.colorOrder.value
    let obj={
      colorName,
      colorCode,
      colorOrder
    }


    axios.post(`${apiBaseUrl}color/create`,obj)
    .then((res)=>res.data)
    .then((finalRes)=>{
      alert(finalRes.message);
      
    })
    
    
  }


  return (
    <div className="min-h-screen bg-gray-100 py-12 px-4">
      <div className="max-w-md mx-auto bg-white rounded-lg shadow-lg p-8">
        {/* Header */}
        <h1 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          Add Color
        </h1>

        {/* Form */}
        <form onSubmit={colorSave} className="space-y-5">
          {/* Color Name Field */}
          <div>
            <label htmlFor="colorName" className="block text-sm font-medium text-gray-700 mb-2">
              Color Name
            </label>
            <input
              type="text"
              name="colorName"
              placeholder="Enter color name"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Color Code Field */}
          <div>
            <label htmlFor="colorCode" className="block text-sm font-medium text-gray-700 mb-2">
              Color Code
            </label>
            <div className="flex gap-2">
              <input
                type="color"
                name="colorCode"
                className="w-16 h-10 border border-gray-300 rounded-lg cursor-pointer"
              />
              <input
                type="text"
                placeholder="#000000"
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Color Order Field */}
          <div>
            <label htmlFor="colorOrder" className="block text-sm font-medium text-gray-700 mb-2">
              Color Order
            </label>
            <input
              type="number"
              name="colorOrder"
              placeholder="Enter order number"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-blue-500 text-white font-semibold py-2 px-4 rounded-lg hover:bg-blue-600 transition duration-200 mt-6"
          >
            Add Color
          </button>
        </form>
      </div>
    </div>
  )
}

export default App
