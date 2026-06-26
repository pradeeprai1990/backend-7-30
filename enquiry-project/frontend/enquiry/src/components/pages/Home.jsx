import React, { useEffect, useState } from 'react'
import Form from '../enquiry/Form'
import DisplayTable from '../enquiry/Display'
import axios from 'axios'
import { ToastContainer, toast } from 'react-toastify';

export default function Home() {
  let apiBaseURL = import.meta.env.VITE_APIBASEPATH

  let [enData, setEndata] = useState([])

  let getEnquiry = () => {
    axios.get(`${apiBaseURL}/enquiry/view`)
      .then((res) => res.data)
      .then((finalRes) => {
        console.log(finalRes);
        setEndata(finalRes.data) //Array[object]

      })
  }

  useEffect(() => {
    getEnquiry()
  }, [])

  let deleteEnquiry = (id) => {

    if (confirm("Are you sure want to delete?")) {
      axios.delete(`${apiBaseURL}/enquiry/delete/${id}`)
        .then((res) => res.data)
        .then((finalRes) => {
          if (finalRes.status) {
            toast.success(finalRes.message)
            getEnquiry()
          }
        })
    }

  }


  return (
    <section className='grid grid-cols-[25%_auto] gap-10 p-10'>
    
      <Form getEnquiry={getEnquiry} />
      <DisplayTable enData={enData} deleteEnquiry={deleteEnquiry} />

      <ToastContainer />
    </section>
  )
}
