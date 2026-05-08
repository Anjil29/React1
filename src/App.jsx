
import Item from "./components/Item";
import Itemdate from "./components/Itemdate";
import './App.css'

function App() {
  const respone= [
    {
      Itemname:"Soap",
      itemdate:"September 12 2006"
    },
    {
      Itemname:"Shampoo",
      itemdate:"March 02 2004"
    }
    ,{
      Itemname:"Handwash",
      itemdate:"November 29 2005"
    },{
      Itemname:"Moisturizer",
      itemdate:"June 1 2004"
    }
  ]
  const clickhandler = ()=>{
    console.log("Item added to cart")
  }
  return (
    <div className="app">

      <div className="items">
      <Item name={respone[0].Itemname}></Item>
      <Itemdate date={respone[0].itemdate}></Itemdate>
      <button onClick={clickhandler}>Add to cart</button>
      </div>

      <div className="items">
      <Item name={respone[1].Itemname}></Item>
      <Itemdate date={respone[1].itemdate}></Itemdate>
      <button onClick={clickhandler}>Add to cart</button>
      </div>

      <div className="items">
      <Item name={respone[2].Itemname}></Item>
      <Itemdate date={respone[2].itemdate}></Itemdate>
      <button onClick={clickhandler}>Add to cart</button>
      </div>

      <div className="items">
      <Item name={respone[3].Itemname}> </Item>
      <Itemdate date={respone[3].itemdate}></Itemdate>
      <button onClick={clickhandler}>Add to cart</button>
      </div>
  
    </div>
  )
}

export default App
