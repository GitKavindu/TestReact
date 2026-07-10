import { ReactNode } from "react"

interface Props{
    children : ReactNode,
    onButtonClick : () => void,
    color ?: string
}

function ReactButton({children, onButtonClick,color='primary'}: Props){
    return <button type="button" className={"btn btn-"+color} onClick={onButtonClick} >{children}</button>
}

export default ReactButton