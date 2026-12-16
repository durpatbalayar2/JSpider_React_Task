import React from 'react'

function ProdCard({data}) {
  return (
    <>
    <div className="col-3 ">
        <div className="card m-3">
            <div className="card-body">
                <p>Name:{data.name}</p>
                <p>Category:{data.category}</p>
                <p>Price:{data.price}</p>
            </div>
        </div>
    </div>
    </>
  )
}

export default ProdCard