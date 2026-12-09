import "./Alert.css"
function Alert({type,message}){
    return(
        <div className="box">
        <p className={type}>{message}</p>
        </div>
    )
}

export default Alert