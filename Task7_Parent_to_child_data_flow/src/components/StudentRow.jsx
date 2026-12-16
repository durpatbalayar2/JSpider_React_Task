import React from 'react'

function StudentRow({data}) {
  return (
    <>
    <tr>
        <td>{data.id}</td>
        <td>{data.name}</td>
        <td>{data.branch}</td>
        <td>{data.score}</td>
    </tr>
    </>
  )
}

export default StudentRow