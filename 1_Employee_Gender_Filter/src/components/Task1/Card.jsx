function Card({ data }) {
  return (
    <>
      <div className="col-3 mt-3">
        <div className="card p-2">
          <div className="card-header">
            <div className="h3">{data.name}</div>
          </div>

          <div className="card-body">
            <p>Gender:{data.gender}</p>
            <p>Salary:{data.salary}</p>
          </div>
        </div>
      </div>
    </>
  );
}

export default Card;
