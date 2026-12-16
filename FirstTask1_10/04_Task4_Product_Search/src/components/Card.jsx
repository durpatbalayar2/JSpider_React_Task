import React from 'react'

function Card({data}) {
  return (
    <>

    <div className="col-3">
        <div className="card m-3">
            <div className="card-body">
                <p>Name:{data.name}</p>
                <p>ProductID:{data.id}</p>
                <p>Price:{data.price}</p>
            </div>
        </div>
    </div>

    </>
  )
}

export default Card