import './ProductCard.css';
import { WHATSAPP_LINK } from '../../../constants/contact'; 
import type { Product } from '../../../types/product.types';

interface ProductCardProps {
    product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {

    const handleTalkToExpert = () => {

        const message = `Hello Clout Cricket!

        I'm interested in the following product:

        Product: ${product.name}
        Price: ₹${product.price}

        Could you please provide more details?`;

            const whatsappUrl = WHATSAPP_LINK(message);

            window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    };

    return (
        <article className="product-card">

            <div className="product-card-image">
                <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                />
            </div>

            <div className="product-card-content">

                <h3 className="product-card-title">
                    {product.name}
                </h3>

                <p className="product-card-price">
                    ₹{product.price.toLocaleString('en-IN')}
                </p>

                <button
                    className="product-card-button"
                    onClick={handleTalkToExpert}
                >
                    Talk to Expert
                </button>

            </div>

        </article>
    );
};

export default ProductCard;