import "./ProfileCard.css";
function Card({ data }) {
  return (
    <div className="container">
     

      <div className="card">
        <div className="card-header">
          <img src={data.avtarImg} alt="" />
        </div>
        <div className="card-body">
          
            <h5>Name:{data.name}</h5>
            <p>Role:{data.role}</p>
            <p>Location:{data.location}</p>
          
        </div>
      </div>
    </div>
  );
}

export default Card;
