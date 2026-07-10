import { useState } from "react"
import Alert from "./Components/Alert"
import CustomAlert from "./Components/CustomAlert"
import ListGroup from "./Components/ListGroup"
import ReactButton from "./Components/ReactButton"

function App(){
  let items = ["New York","Tokiyo","London","Perth","Paris"]


  const [showAlert,setShowAlert]=useState(false)
  
  const handleItemSelect = (item:string) => {
    console.log(item)
  }

  const handleBttonClick = () => {
    
    setShowAlert(true)
    console.log(showAlert)
  }

  const handleCustomAlertShow = () => {
    setShowAlert(false)
    console.log(showAlert)
  }

  return <div>
    <ListGroup items={items} heading="Cities" onSelectItem={handleItemSelect}/>
    <br /><br />

    {showAlert===true && (<CustomAlert OnButtonClick={handleCustomAlertShow}></CustomAlert>) }

    <ReactButton onButtonClick={handleBttonClick} >Test Button</ReactButton>
  </div>
}

export default App