import { useState } from "react"
import { toppingOptions,} from '../data'

const OrderForm = ({ orders, setOrders }) => {
    const [toppings1, setToppings1] = useState('')
    const [toppings2, setToppings2] = useState('')
    const [size, setSize] = useState(0)
    const [crust, setCrust] = useState('')


    const handleOrder = (e) => {
        e.preventDefault()
        const newOrder = {
            crust,
            size,
            toppings1,
            toppings2
        }
        setOrders([...orders, newOrder])
        setCrust('')
        setSize(0)
        setToppings1('')
        setToppings2('')
    }

return (
    <div>
        <form onSubmit={handleOrder} className='orderForm'>
            <button type='submit' className="orderButton">Add to Order</button>

            <label htmlFor="crust">Crust:</label>
            <select id="crust" value={crust} onChange={e => setCrust(e.target.value)}>
                <option value=""> </option>
                <option value="Thin">Thin Crust</option>
                <option value="Regular">Regular Crust</option>
                <option value="Deep Dish">Deep Dish</option>
            </select>
            
            <label htmlFor="size">Size:</label>
            <select id="size" value={size} onChange={e => setSize(e.target.value)}>
                <option value=""> </option>
                <option value={12}>12"</option>
                <option value={14}>14"</option>
                <option value={16}>16"</option>
                <option value={18}>18"</option>
                <option value={20}>20"</option>
            </select>
            <label htmlFor="toppings1">Topping 1:</label>
            <select value={toppings1} onChange={e => setToppings1(e.target.value)}
                id="toppings1"
            >
                {toppingOptions.map((option, index) => (
                    <option key={index} value={option}>{option}</option>
                ))}
            </select>
            <label htmlFor="toppings2">Topping 2:</label>
            <select id="toppings2" value={toppings2} onChange={e => setToppings2(e.target.value)}>
                {toppingOptions.map((option, index) => (
                    <option key={index} value={option}>{option}</option>
                ))}
            </select>
        </form>
    </div>
)
}
export default OrderForm