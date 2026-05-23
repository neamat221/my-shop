export default function Shop({shop, handleAddToCart}){

    const {
        name,
        image,
        category,
        location,
        owner,
        rating,
        phone,
        email
    } = shop;

    return(
        <div className="shop-card">

            <img src={image} alt={name} />

            <h2>{name}</h2>

            <p><strong>Category:</strong> {category}</p>

            <p><strong>Location:</strong> {location}</p>

            <p><strong>Owner:</strong> {owner}</p>

            <p><strong>Rating:</strong> ⭐ {rating}</p>

            <p><strong>Phone:</strong> {phone}</p>

            <p><strong>Email:</strong> {email}</p>

            <button
                onClick={() => handleAddToCart(shop)}
                className="cart-btn"
            >
                Add To Cart
            </button>

        </div>
    )
}