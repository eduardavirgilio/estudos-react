import './App.css'
import ProductsList from './Components/ProductsList';
import ShoppingList from './Components/ShoppingList';
import MyButton from './Components/MyButton';
import { useState } from 'react';

function App() {
  const [count, setCount] = useState(0);
  function handleClick() {
    setCount(count + 1);
  }

  return (
    <>
    <h3>Lista de produtos</h3>
    <ProductsList/>
    <h3>Lista de produtos Shopping</h3>
    <ShoppingList/>
    <MyButton count={count} onClick={handleClick} />
    <MyButton count={count} onClick={handleClick} />
    </>
  )
}

export default App
