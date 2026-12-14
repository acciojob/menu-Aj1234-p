import { useState } from 'react';
import Menu from './Menu';
import './style.css'
const menu = [
  {
    id: 1,
    name: "Masala Dosa",
    category: "Breakfast",
    price: 80,
    image: "https://picsum.photos/seed/masala-dosa/400/300",
    description: "Crispy rice crepe filled with spiced potato, served with chutney and sambar."
  },
  {
    id: 2,
    name: "Poha",
    category: "Breakfast",
    price: 40,
    image: "https://picsum.photos/seed/poha/400/300",
    description: "Flattened rice cooked with onions, peanuts and lemon, topped with sev."
  },
  {
    id: 3,
    name: "Aloo Paratha",
    category: "Breakfast",
    price: 60,
    image: "https://picsum.photos/seed/aloo-paratha/400/300",
    description: "Whole wheat flatbread stuffed with spiced potato, served with curd and pickle."
  },
  {
    id: 4,
    name: "Idli Sambar",
    category: "Breakfast",
    price: 50,
    image: "https://picsum.photos/seed/idli-sambar/400/300",
    description: "Soft steamed rice cakes with hot sambar and coconut chutney."
  },
  {
    id: 5,
    name: "Paneer Butter Masala Thali",
    category: "Lunch",
    price: 180,
    image: "https://picsum.photos/seed/paneer-thali/400/300",
    description: "Paneer in creamy tomato gravy with roti, rice, dal and salad."
  },
  {
    id: 6,
    name: "Veg Biryani",
    category: "Lunch",
    price: 140,
    image: "https://picsum.photos/seed/veg-biryani/400/300",
    description: "Fragrant basmati rice cooked with vegetables and whole spices, served with raita."
  },
  {
    id: 7,
    name: "Chole Bhature",
    category: "Lunch",
    price: 120,
    image: "https://picsum.photos/seed/chole-bhature/400/300",
    description: "Spicy chickpea curry with two fluffy fried bhature and onion salad."
  },
  {
    id: 8,
    name: "Dal Tadka with Rice",
    category: "Lunch",
    price: 110,
    image: "https://picsum.photos/seed/dal-tadka/400/300",
    description: "Yellow lentils tempered with garlic and cumin, served with steamed rice."
  },
  {
    id: 9,
    name: "Mango Shake",
    category: "Shakes",
    price: 90,
    image: "https://picsum.photos/seed/mango-shake/400/300",
    description: "Thick shake made with ripe mango, milk and a little sugar."
  },
  {
    id: 10,
    name: "Chocolate Shake",
    category: "Shakes",
    price: 100,
    image: "https://picsum.photos/seed/chocolate-shake/400/300",
    description: "Rich chocolate shake blended with ice cream and topped with chocolate syrup."
  },
  {
    id: 11,
    name: "Banana Shake",
    category: "Shakes",
    price: 70,
    image: "https://picsum.photos/seed/banana-shake/400/300",
    description: "Creamy banana blended with chilled milk and a pinch of cardamom."
  },
  {
    id: 12,
    name: "Strawberry Shake",
    category: "Shakes",
    price: 95,
    image: "https://picsum.photos/seed/strawberry-shake/400/300",
    description: "Fresh strawberry shake with milk and vanilla ice cream."
  }
];

function App() {
  const [items,setitems] = useState(menu);
  const [itemId,setItemId] = useState("");
  function handleCategory(e){
      console.log("category ",e.target.textContent);
      const selectId = e.target.textContent==="Breakfast" ? "menu-item-breakfast" 
                       : e.target.textContent==="Lunch" ?  "menu-item-lunch" : "menu-item-shakes";
      setItemId(selectId); 
      setitems(
        menu.filter((item)=>{
          return item.category===e.target.textContent || e.target.textContent==='All';
        })
      )
      
  }
   return(
    <>
       <div className='container' id='main'>
        <div className='heading-container'>
           <h1>Our Menu</h1>
           <div className='heading-line'></div>
        </div>
        <div className='button-container'>
          <button className='btn' onClick={handleCategory}>All</button>
          <button className='btn' id='filter-btn-1' onClick={handleCategory}>Breakfast</button>
          <button className='btn' id='filter-btn-2' onClick={handleCategory}>Lunch</button>
          <button className='btn' id='filter-btn-3' onClick={handleCategory}>Shakes</button>
        </div>
        <div className='menu-container' data-test-id={itemId === "" ? "":itemId}>
            {
              items.map((item)=>(
                <Menu key={item.id} item={item}></Menu>
              ))
            }
        </div>
       </div>
    </>
   )
}

export default App;
