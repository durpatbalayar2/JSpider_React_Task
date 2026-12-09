function Card({ data, handleStatus }) {
  return (
    <>
      <div className="col-3">
        <div className="card m-3">
          <div className="card-body">
            <p>
              ID:{data.id}{" "}
              <span
                onClick={() => handleStatus(data.id)}
                className="float-end btn btn-danger btn-sm"
              >
                Change Status
              </span>{" "}
            </p>
            <p>Name:{data.name}</p>
            <p>Dept:{data.department}</p>
            <p>
              Status:
              {data.active ? (
                <span className="text-success">Active</span>
              ) : (
                <span className="text-danger">InActive</span>
              )}
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

export default Card;
