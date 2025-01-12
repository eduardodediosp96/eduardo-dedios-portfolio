// @Components
import Typography from '@commonComponents/Typography/Typography';

// @Styles
import { PortfolioFooter } from './Footer.styles';

const Footer = () => {
  return (
    <PortfolioFooter>
      <Typography variant="body2" className="desktop-footer">
        Design and code by Eduardo Dedios © 2025
      </Typography>
      <Typography variant="body2" className="mobile-footer">
        Eduardo Dedios © 2025
      </Typography>
    </PortfolioFooter>
  );
};

export default Footer;
