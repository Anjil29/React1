export default function Itemdate(props){
    return(
        <div className="itemdate">
            <p>{props.date}</p>
            {props.children}
        </div>
    )
}