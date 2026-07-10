"use client";
import React, { useEffect, useState } from "react";
import { Pencil } from "lucide-react";
import axios from "axios";
import { Link } from "react-router";

const ViewColor = () => {
  const [showSearch, setShowSearch] = useState(false);
  const [name, setName] = useState("");
  const [code, setCode] = useState("");


  let [ids,setIds]=useState([])

  let [data, setData] = useState([])

  // Sample color data
  // const colors = [
  //   { name: "Red", code: "#FF0000", order: 1, status: "Active" },
  //   { name: "Blue", code: "#0000FF", order: 2, status: "Deactive" },
  // ];

  let apiBaseUrl = import.meta.env.VITE_APIBASEURL

  let getColors = () => {
    axios.get(`${apiBaseUrl}color/view`,{
      params:{
        name,
        code
      }
    })
      .then((res) => res.data)
      .then((finalRes) => {
        console.log(finalRes);
        if (finalRes.status) {
          setData(finalRes.data)
        }
      })
  }

  useEffect(() => {
    getColors()
  }, [])


  // let searchData=()=>{


  //   console.log(name,code)
  // }


  let getCheckValue=(e)=>{

      let checkValue=e.target.value

      // console.log(checkValue);
      
      if(e.target.checked){
          setIds([...ids,checkValue])
      }
      else{
          setIds(ids.filter((v)=>v!=checkValue))
      }
      
  }


  let allSelect=(e)=>{
    if(e.target.checked){
         setIds(data.map((obj)=>obj._id)) //Array
    }
    else{
      setIds([])
    }
  }
  // console.log(ids);
  
  let multiDelele=()=>{
       if(ids.length>=1){
        let obj={
          ids
        }
        axios.post(`${apiBaseUrl}color/multidelete` ,obj )
        .then((res)=>res.data)
        .then((finalRes)=>{
          if(finalRes.status){
            alert(finalRes.message)
             getColors()
          }
        })

       }
       else{
        alert("Please select one check checkbox")
       }
  }

  let changeStatus=()=>{
    if(ids.length>=1){
      let obj={
        ids
      }
      axios.post(`${apiBaseUrl}color/changestatus` ,obj )
      .then((res)=>res.data)
      .then((finalRes)=>{
        if(finalRes.status){
          alert(finalRes.message)
           getColors()
        }
      })

     }
     else{
      alert("Please select one check checkbox")
     }
  }

  return (
    <div className="p-4 border rounded-lg shadow-md">
      {/* Search bar */}
      {showSearch && (
        <div className="bg-white p-3 border-b">
          <div className="flex items-center border  w-[500px] rounded-md px-2 py-1">
            <input
              type="text"
              placeholder="Search Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="flex-grow px-2   py-1 outline-none"
            />

             <input
              type="text"
              placeholder="Search Code"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="flex-grow px-2   py-1 outline-none"
            />
            <button
              type="button"
              onClick={getColors}
              className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded"
            >
              🔍
            </button>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="flex items-center justify-between bg-gray-100 px-4 py-2 rounded-t">
        <h2 className="text-lg font-bold">View Color</h2>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowSearch(!showSearch)}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-3 py-1 rounded"
          >
            Filter
          </button>
          <button
            type="button"
            onClick={changeStatus}
            form="colorForm"
            className="bg-green-700 hover:bg-green-800 text-white font-semibold px-4 py-1 rounded"
          >
            Change Status
          </button>
          <button
            type="button"
            onClick={multiDelele}
            form="colorForm"
            className="bg-red-600 hover:bg-red-700 text-white font-semibold px-4 py-1 rounded"
          >
            Delete
          </button>
        </div>
      </div>

      {/* Table inside form */}
      <form id="colorForm" method="POST" action="/api/colors">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-2">
                  <input
                   type="checkbox"
                   
                   onChange={allSelect}
                   checked={data.length==ids.length}
                   
                   
                   />
                </th>
//data , ids

                <th className="px-4 py-2 text-xs font-medium text-gray-700 uppercase tracking-wider">
                  Color Name
                </th>
                <th className="px-4 py-2 text-xs font-medium text-gray-700 uppercase tracking-wider">
                  Code
                </th>
                <th className="px-4 py-2 text-xs font-medium text-gray-700 uppercase tracking-wider">
                  Order
                </th>
                <th className="px-4 py-2 text-xs font-medium text-gray-700 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-4 py-2 text-xs font-medium text-gray-700 uppercase tracking-wider">
                  Action
                </th>
              </tr>
            </thead>
            <tbody>
              {data.map((color, index) => (
                <tr
                  key={index}
                  className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}
                >
                  <td className="px-4 py-2">
                    <input
                      type="checkbox"
                      value={color._id}
                      onChange={getCheckValue}

                      checked={ ids.includes(color._id)  }
                    />
                  </td>
                  <td className="px-4 py-2 font-medium text-gray-900">
                    {color.name}
                  </td>
                  <td className="px-4 py-2 text-blue-600">{color.code}</td>
                  <td className="px-4 py-2">{color.order}</td>
                  <td className="px-4 py-2">
                    {
                      color.status ? "Active" : "DeActive"
                    }
                  </td>
                  <td className="px-4 py-2">
                    <Link to={`/edit-color/${color._id}`}>
                    <button
                      type="button"
                      className="bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-full"
                    >
                      <Pencil size={16} />
                    </button>
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </form>
    </div>
  );
};

export default ViewColor;
