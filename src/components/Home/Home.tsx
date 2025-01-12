// @Components
import Typography from '@commonComponents/Typography/Typography';
import Card from '@commonComponents/Card/Card';

// @Hooks
import { useCopyToClipboard } from '@hooks/useCopyToClipboard';

// @Icons
import { GithubIcon, LinkedinIcon, MailIcon } from '@icons';

// @Styles
import {
  ContactSection,
  PortfolioHome,
  PortfolioTitleContainer,
} from './Home.styles';
import { PortfolioLink } from '@styles/Styles';

// @Utils

const Home = ({ isHome }: { isHome: boolean }) => {
  const copyToClipboard = useCopyToClipboard();

  return (
    <PortfolioHome>
      <PortfolioTitleContainer>
        <Typography variant="title1" as="span" margin="0">
          Welcome!
        </Typography>
        <Typography variant="title1" as="span" margin="0">
          I'm Eduardo Dedios
        </Typography>
        <Typography variant="title1" as="span" accent margin="0">
          Senior Full-Stack Engineer
        </Typography>
        <Typography variant="body1" as="p" margin="2 0">
          Full-Stack Engineer with hands-on experience creating visually
          appealing user experiences and managing development tasks across
          startup and enterprise environments.
        </Typography>
      </PortfolioTitleContainer>
      <ContactSection isHome={isHome}>
        <PortfolioLink
          to="https://github.com/eduardodediosp96?tab=overview&from=2023-08-01&to=2023-08-31"
          target="_blank"
          aria-label="Go to Github page"
        >
          <Card noPadding isInteractive noAnimation>
            <GithubIcon />
          </Card>
        </PortfolioLink>
        <PortfolioLink
          to="https://www.linkedin.com/in/eduardo-dedios-a480151a6/"
          target="_blank"
          aria-label="Go to Linkedin page"
        >
          <Card noPadding isInteractive noAnimation>
            <LinkedinIcon />
          </Card>
        </PortfolioLink>
        <Card
          noPadding
          isInteractive
          noAnimation
          onClick={() => copyToClipboard('eduardodediosp96@gmail.com')}
          aria-label="Copy email to clipboard"
        >
          <MailIcon />
        </Card>
      </ContactSection>
    </PortfolioHome>
  );
};

export default Home;
