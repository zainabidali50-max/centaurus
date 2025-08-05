import React from 'react';

const ZainTable = () => {
  const students = [
    {
      rollNumber: '01',
      class: '9th',
      idCard: '088334084573408',
      status: 'Pass',
    },
    
    {
      rollNumber: '02',
      class: '10th',
      idCard: '088334084573409',
      status: 'Fail',
    },
    {
      rollNumber: '03',
      class: '10th',
      idCard: '088334084573409',
      status: 'Fail',
    },
    {
      rollNumber: '04',
      class: '10th',
      idCard: '088334084573409',
      status: 'pass',
    },
    // Add more records as needed
  ];

  return (
    <section className="p-6">
      <h1 className="text-2xl font-semibold mb-4">First Table</h1>
      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-400">
          <thead className="bg-gray-100">
            <tr>
              <th className="border border-gray-400 px-4 py-2 text-left">Roll Number</th>
              <th className="border border-gray-400 px-4 py-2 text-left">Class</th>
              <th className="border border-gray-400 px-4 py-2 text-left">ID Card</th>
              <th className="border border-gray-400 px-4 py-2 text-left">Pass/Fail</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student, index) => (
              <tr key={index} className="bg-white">
                <td className="border border-gray-400 px-4 py-2">{student.rollNumber}</td>
                <td className="border border-gray-400 px-4 py-2">{student.class}</td>
                <td className="border border-gray-400 px-4 py-2">{student.idCard}</td>
                <td className="border border-gray-400 px-4 py-2">{student.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default ZainTable;
