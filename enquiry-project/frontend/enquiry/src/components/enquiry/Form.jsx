import axios from 'axios'
import React, { useState } from 'react'
import { ToastContainer, toast } from 'react-toastify';

export default function Form({getEnquiry}) {
  let apiBaseURL = import.meta.env.VITE_APIBASEPATH
  let [name, setName] = useState('')
  let [email, setEmail] = useState('')
  let [phone, setPhone] = useState('')
  let [message, setMessage] = useState('')

  console.log(apiBaseURL);

  let saveEnquiry = (e) => {
    e.preventDefault()
    let obj = {
      name,
      email,
      phone,
      message
    }
    axios.post(`${apiBaseURL}/enquiry/create`, obj)
      .then((res) => res.data)
      .then((finalRes) => {
        if (finalRes.status) {
          // e.target.reset() 
          setName('')
          setEmail('')
          setPhone('')
          setMessage('')
          toast.success(finalRes.message)
          getEnquiry()
        }
        else {
          toast.error(finalRes.message)
        }

      })



    // console.log(name);
    // console.log(email);
    // console.log(phone);
    // console.log(message);

    // let obj={
    //   name:e.target.name.value,
    //   email:e.target.email.value,
    //   phone:e.target.phone.value,
    //   message:e.target.message.value,
    // }
    // console.log(obj);

  }

  return (
    <section className="max-w-xl rounded-3xl border border-slate-200 bg-white p-8 shadow-lg shadow-slate-200/50">

      <ToastContainer />
      <div className="mb-8">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-sky-600">Contact</p>
        <h2 className="mt-3 text-3xl font-semibold text-slate-900">Send us a message</h2>
        <p className="mt-2 text-sm text-slate-500">
          Enter your details and see them displayed in the table.
        </p>


      </div>

      <form onSubmit={saveEnquiry} className="space-y-6">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-slate-700">
            Name
          </label>
          <input
            id="name"
            value={name} //{name}
            onChange={(e) => setName(e.target.value)}
            name="name"
            type="text"
            placeholder="John Doe"
            className="mt-2 block w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-sky-500 focus:bg-white focus:ring-2 focus:ring-sky-100"
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-slate-700">
            EMail
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="mt-2 block w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-sky-500 focus:bg-white focus:ring-2 focus:ring-sky-100"
          />
        </div>

        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-slate-700">
            Phone
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="(123) 456-7890"
            className="mt-2 block w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-sky-500 focus:bg-white focus:ring-2 focus:ring-sky-100"
          />
        </div>

        <div>
          <label htmlFor="message" className="block text-sm font-medium text-slate-700">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows="5"
            placeholder="Tell us how we can help..."
            className="mt-2 block w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-sky-500 focus:bg-white focus:ring-2 focus:ring-sky-100"
          />
        </div>

        <button
          type="submit"
          className="inline-flex w-full justify-center rounded-2xl bg-sky-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-offset-2"
        >
          Send Message
        </button>
      </form>
    </section>
  )
}
