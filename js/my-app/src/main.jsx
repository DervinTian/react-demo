import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Counter from './Counter.jsx'
import ShoppingList from './ShoppingList.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Counter />
    <ShoppingList/>
  </StrictMode>,
)
