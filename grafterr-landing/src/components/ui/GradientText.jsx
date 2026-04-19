import PropTypes from "prop-types";

const GradientText = ({ children }) => (
  <span className="gradient-text">{children}</span>
);

GradientText.propTypes = {
  children: PropTypes.node.isRequired
};

export default GradientText;
