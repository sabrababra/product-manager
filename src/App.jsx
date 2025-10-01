
import { useEffect, useState } from 'react'
import './App.css'
import laptop from './assets/images/laptop.png'
import { FaPlus } from "react-icons/fa6";
import { FaMinus } from "react-icons/fa";
import cross from './assets/images/cross.jpg'
function App() {

  const [items, setItems] = useState([]);
  useEffect(() => {
    fetch('data.json')
      .then(res => res.json())
      .then(data => setItems(data))
  }, [])


  const [select, setSelect] = useState([]);
  const handleSelect = (data) => {
    const priceValue = Number(data.price.replace("$", '').replaceAll(',', ''));
    const exist=select.find(item=>item.id===data.id)
    
    const newItem = {
      ...data,
      quantity:1,
      currentPrice: priceValue
    }
    if(!exist){
      setSelect([...select, newItem])
    }
    
  }



  const handlePlus = (id) => {
    const selectUpdateForPlus = select.map(item => {
      if (item.id === id) {
        const priceValue = Number(item.price.replace("$", '').replaceAll(',', ''));
        return {
          ...item,
          quantity:1+item.quantity,
          currentPrice: priceValue + item.currentPrice,

        }

      }
      return item;
    });
    setSelect(selectUpdateForPlus);
  }

  const handleMinus = (id) => {
    const selectUpdateForMinus = select.map(item => {
      if (item.id === id && item.quantity > 1) {
        const priceValue = Number(item.price.replace("$", '').replaceAll(',', ''));
        return {
          ...item,
          quantity:item.quantity-1,
          currentPrice:  item.currentPrice-priceValue,

        }
      }
      return(item)
    });
    setSelect(selectUpdateForMinus)
  }

  const handleDelete = (id) => {
    const update = select.filter(a => a.id !== id);
    setSelect(update)
  }

  const totalPrice=select.reduce((preview,value)=>preview+value.currentPrice,0)


  return (
    <div className='bg-gray-50'>
      <div className=' w-10/12 mx-auto'>
        <div className='flex items-center justify-center gap-3 pt-10'>
          <img className='w-10' src={laptop} alt="" />
          <h1 className='font-bold text-[30px]'>Laptop Mania</h1>
        </div>
        <div className='flex items-center justify-evenly gap-10'>
          <div>
            <h1 className='font-semibold text-[24px]'>Products</h1>
            <div className='bg-white border-1 border-gray-400 rounded p-5 flex items-center justify-center gap-5'>
              {
                items.map(item => <div
                  key={item.id}
                  className='border-1 border-gray-400 rounded p-5'>
                  <div className='space-y-3 text-center font-bold text[16px]'>
                    <p>{item.model}</p>
                    <p>{item.price}</p>
                    <button
                      onClick={() => handleSelect(item)}
                      className='btn bg-green-600 text-white rounded-xl'>Add to cart</button>
                  </div>
                </div>)
              }
            </div>
          </div>
          <div>
            <h1 className='font-semibold text-[24px]'>Carts</h1>
            <div className='border-1 border-gray-400 rounded bg-white p-5 space-y-2 '>
              {select.length === 0 ?
                <h1 className='text-center font-medium'>No product added</h1> :
                <div>
                  {
                    select.map(x =>
                      <div
                        key={x.id}
                        className='flex items-center justify-between gap-8 space-y-5'
                      >
                        <div className='text-[16px] font-bold'>
                          <h1>{x.model}</h1>
                          <p>${x.currentPrice}</p>
                        </div>
                        <div className='flex items-center justify-evenly gap-5 w-full'>
                          <div>
                            <FaPlus
                              onClick={() => handlePlus(x.id)} />
                            <FaMinus
                              onClick={() => handleMinus(x.id)}
                            />
                          </div>
                          <div>
                            <p>{x.quantity}</p>
                          </div>
                          <div>
                            <img
                              onClick={() => handleDelete(x.id)}
                              className='w-4' src={cross} alt="" />
                          </div>
                        </div>
                      </div>
                    )

                  }
                </div>
              }

              <p className='text-xl font-bold'>
                Total price: ${totalPrice}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
