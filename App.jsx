import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './Header'
import './Header.css'
import Cardheading from './Cardheading'
import './card.css'

function App() {

  return (
    <>
      <Header/>
      <Cardheading/>
      <div className='img'>
        <img src="https://demos.codezeel.com/wordpress/WCM09/WCM090222/default/wp-content/uploads/2023/10/02-12-600x720.jpg"  />
        <img src="https://demos.codezeel.com/wordpress/WCM09/WCM090222/default/wp-content/uploads/2023/10/02-600x720.jpg" alt=""/>
        <img src="https://demos.codezeel.com/wordpress/WCM09/WCM090222/default/wp-content/uploads/2023/10/02-15-600x720.jpg" alt="" />
        <img src="https://demos.codezeel.com/wordpress/WCM09/WCM090222/default/wp-content/uploads/2023/10/02-19-600x720.jpg" alt="" />
        <img src="https://demos.codezeel.com/wordpress/WCM09/WCM090222/default/wp-content/uploads/2023/10/02-13-600x720.jpg" alt="" />
      </div>
      <div className='h5'>
        <h4>Full Rim Fashionable and Stylish Sunglasses</h4>
        <h4>Women Solid Round Neck Cotton T-Shirt</h4>
        <h4>Tommy Hilfiger Skinny Mid-Rise Jeans For Women</h4>
        <h4>Dolce & Gabbana Medium Sicily Shoulder Bag</h4>
        <h4>Dolce & Gabbana Medium Sicily Shoulder Bag</h4>
      </div>
      <div className='P1'>
        <p>⭐⭐⭐⭐</p>
         <p>⭐⭐⭐⭐⭐</p>
          <p>⭐⭐⭐</p>
           <p>⭐⭐⭐⭐⭐</p>
            <p>⭐⭐</p>
      </div>
      <div className='rupees'>
         <h2>$18</h2>
         <h2>$22</h2>
         <h2>$23</h2>
         <h2>$24</h2>
         <h2>$28</h2>
      </div>
      <div className='cart2'>
        <img src="https://demos.codezeel.com/wordpress/WCM09/WCM090222/default/wp-content/uploads/2023/10/02-4-600x720.jpg" alt="" />
         <img src="https://demos.codezeel.com/wordpress/WCM09/WCM090222/default/wp-content/uploads/2023/10/02-8-600x720.jpg" alt="" />
         <img src="https://demos.codezeel.com/wordpress/WCM09/WCM090222/default/wp-content/uploads/2023/10/02-14-600x720.jpg" alt="" />
        <img src="https://demos.codezeel.com/wordpress/WCM09/WCM090222/default/wp-content/uploads/2023/10/02-16-600x720.jpg" alt="" />
         <img src="https://demos.codezeel.com/wordpress/WCM09/WCM090222/default/wp-content/uploads/2025/04/cat-2-1.jpg" alt="" />
      </div>
      
    </>
  )
}

export default App
