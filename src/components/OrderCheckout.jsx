

const OrderCheckout = ({ orders }) => {

    const priceTotal = orders.reduce((sum, order) => 
        sum + order.price, 0)

  return (

    <div className='orderCheckout'>
        <div>

      {orders.map(order => (
        <div key={order.id}>
            <p>{order.size}" - {order.toppings1} {order.toppings2} Pizza - {order.crust} Crust</p>
            <p>${order.price}</p>
        </div>
        ))}

        </div>
        
            <button className='orderButton'>Order</button>
        
        <h3>Total: ${priceTotal.toFixed(2)}</h3>
    </div>

  )
}

export default OrderCheckout