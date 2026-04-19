import PropTypes from "prop-types";

const GradientButton = ({ href, text }) => (
  <a className="gradient-button" href={href}>
    {text}
  </a>
);

GradientButton.propTypes = {
  href: PropTypes.string.isRequired,
  text: PropTypes.string.isRequired
};

export default GradientButton;
