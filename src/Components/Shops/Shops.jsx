import { useEffect, useState } from "react";
import Shop from "../Shop/Shop";
import './Shops.css'

export default function Shops(){

    const [shops, setShops] = useState([]);
    const [cart, setCart] = useState([]);

    useEffect(() => {
        fetch('https://raw.githubusercontent.com/neamat221/shop1/refs/heads/main/shop.json')
        .then(res => res.json())
        .then(data => setShops(data))
    }, [])

    const handleAddToCart = (shop) => {

        const exists = cart.find(item => item.id === shop.id);

        if(!exists){
            setCart([...cart, shop]);
        }
    }

    return(
        <div>

            <div className="cart-container">
                <h2>🛍️ Cart : {cart.length}</h2>

                {
                    cart.map(item => (
                        <p key={item.id}>{item.name}</p>
                    ))
                }
            </div>

            <div className="shops-container">

                {
                    shops.map(shop => (
                        <Shop
                            key={shop.id}
                            shop={shop}
                            handleAddToCart={handleAddToCart}
                        ></Shop>
                    ))
                }

            </div>

        </div>
    )
}