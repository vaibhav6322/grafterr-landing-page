import PropTypes from "prop-types";

const ProductCard = ({ product }) => (
  <article className="product-card">
    <h3>{product.title}</h3>
    <p className="sr-only">{product.description}</p>
    <div className={`product-card__visual product-card__visual--${product.variant}`} aria-hidden="true">
      <div className="product-card__screen" />
      <div className="product-card__glow" />
    </div>
  </article>
);

ProductCard.propTypes = {
  product: PropTypes.shape({
    title: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    variant: PropTypes.string.isRequired
  }).isRequired
};

export default ProductCard;
