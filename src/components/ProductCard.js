import React from 'react'
import { Link } from 'react-router-dom'
export default function ProductCard({elem , addToCart}) {
  return (
    <>
    
    <Link to={`/product/${elem._id}`}>
      <div className='card'>
        <div className='card_top'>
          <img src={`http://localhost:5000/${elem.images}`}/>
        </div>
        <div className='card_bottom'>
          <h2>{elem.title}</h2>
          <p>{elem.price}₽</p>

        </div>      

    </div>
    </Link>
    <button onClick={() => addToCart(elem)}>Add to cart</button>
    </>
    
  )
}
