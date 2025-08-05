import { tableData } from '@/constants/tableJson'
import React from 'react'

const Table = () => {
    
    return (
        <>
            <section>
                <div className="px-10">
                    <h1 className="text-xl font-bold mb-4">My Table</h1>
                    <div className="overflow-x-auto">
                        <table className="min-w-full table-auto border border-gray-300 text-sm">
                            <thead className="bg-gray-200 text-gray-700 uppercase text-xs font-medium">
                                <tr>
                                    <th className="border border-gray-300 px-4 py-2 text-left">No.</th>
                                    <th className="border border-gray-300 px-4 py-2 text-left">Name</th>
                                    <th className="border border-gray-300 px-4 py-2 text-left">Age</th>
                                    <th className="border border-gray-300 px-4 py-2 text-left">Phone Number</th>
                                </tr>
                            </thead>
                            <tbody>
                                {tableData.map((person, index) => (
                                    <tr
                                        key={person.id}
                                        className={index % 2 === 0 ? 'bg-white' : 'bg-gray-100'}
                                    >
                                        <td className="border border-gray-300 px-4 py-2">{person.id}</td>
                                        <td className="border border-gray-300 px-4 py-2">{person.name}</td>
                                        <td className="border border-gray-300 px-4 py-2">{person.age}</td>
                                        <td className="border border-gray-300 px-4 py-2">{person.phone}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Table