export default function Item(props){
    return(
        <div className="item">
           <p> {props.name}</p>
           {props.children}
        </div>
    )
}