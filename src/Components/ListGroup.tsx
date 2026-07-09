function ListGroup(){
    let items = [
        "New York",
        "Tokiyo",
        "London",
        "Perth",
        "Paris"
    ]

    //items = []

    let selectedIndex = 0

    const getMessage = () => {
        items.length === 0 && <p>No item found!</p>
    }

    return (
        <>
            <h1>List Group</h1>
            {   items.length === 0 && <p>No item found!</p> }
            <ul className="list-group">
                {   
                    items.map( ( item , index ) => 
                        <li 
                            key={item} className={ selectedIndex === index ? 'list-group-item active':'list-group-item' }
                            onClick={ () => { selectedIndex =index } }
                        >
                            {item}
                        </li> 
                    )
                }
            </ul>
        </>
    )
    
}

export default ListGroup;