import '../styles/style';
function Menu({item}){
  
   return(
    <>
        <div className="item-container">
          <div className="image-container">
            <img src={item.image} alt="dishes_fired" />
          </div>
          <div className="infor-container">
            <div className='name-price-container'>
              <span className="item-name">{item.name}</span>
              <span className="item-price">{item.price}</span>
            </div>
               <p className="item-information">{item.description}</p>
          </div>
        </div>
    </>
   )
}
export default Menu;