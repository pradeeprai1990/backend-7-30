import React from 'react'

export default function DisplayTable({ enData,deleteEnquiry }) {


  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-lg shadow-slate-200/50">
      <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">Submissions</p>
          <h2 className="mt-2 text-2xl font-semibold text-slate-900">Form Data</h2>
        </div>
        <p className="text-sm text-slate-500">Delete and Edit actions are visible in each row.</p>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200 text-sm">
          <thead className="bg-slate-50 text-left text-slate-700">
            <tr>
            <th className="px-4 py-3 font-medium">Sr No</th>
              <th className="px-4 py-3 font-medium">Name</th>
              <th className="px-4 py-3 font-medium">EMail</th>
              <th className="px-4 py-3 font-medium">Phone</th>
              <th className="px-4 py-3 font-medium">Message</th>
              <th className="px-4 py-3 font-medium">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 bg-white">

            {
              enData.length >= 1 ?
                enData.map((obj, index) => {
                  return (
                    <tr className="hover:bg-slate-50">
                      <td className="px-4 py-4 align-top text-slate-900">
                        {
                          index+1
                        }
                      </td>
                      <td className="px-4 py-4 align-top text-slate-900">
                        {
                          obj.name
                        }
                      </td>
                      
                      <td className="px-4 py-4 align-top text-slate-900">
                        {obj.email}
                      </td>
                      <td className="px-4 py-4 align-top text-slate-900">
                        {
                          obj.phone
                        }
                      </td>
                      <td className="px-4 py-4 align-top text-slate-900">
                        {
                          obj.message
                        }
                      </td>
                      <td className="px-4 py-4 align-top">
                        <div className="flex flex-col gap-2 sm:flex-row">
                          <button
                            type="button"
                            className="rounded-2xl bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-200"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={()=>deleteEnquiry(obj._id)}
                            className="rounded-2xl bg-rose-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-rose-700"
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                })
                :

                <tr>
                  <td colSpan={7}>No Data Found</td>
                </tr>
            }


          </tbody>
        </table>
      </div>
    </div>
  )
}
