import React from 'react'

function Card({data}) {
  return (
    <>

    <div className="col-3">
        <div className="card m-3">
            <div className="card-body">
                <p>Name:{data.name}</p>
                <p>Gender:{data.gender}</p>
                <p>Salary:{data.salary}</p>
            </div>
        </div>
    </div>

    </>
  )
}

export default Card