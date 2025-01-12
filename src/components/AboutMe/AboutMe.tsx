// @Components
import AboutMeCard from './AboutMeCard';
import Card from '@commonComponents/Card/Card';

// @Icons
import SVGIcon, { CodeIcon, GamingIcon, ReactIcon, StudyIcon } from '@icons';

// @Images
import SFPhoto from '@images/sf-photo.jpg';
import TourismPhoto from '@images/tourism-photo.jpg';
import DogPhoto from '@images/dog-photo.jpg';

// @Styles
import { AboutMeContainer, AboutMeImg } from './AboutMe.styles';

const AboutMe = () => {
  return (
    <AboutMeContainer>
      <Card noPadding height="450px">
        <AboutMeImg src={DogPhoto} />
      </Card>
      <AboutMeCard
        icon={<SVGIcon icon={ReactIcon} fill="accent" />}
        description={[
          'Experience: 7 years',
          'Libraries / frameworks: React, Angular, Vue',
          'Languages: Javascript, Typescript',
        ]}
        title="Full Stack Developer"
      />
      <Card noPadding>
        <AboutMeImg src={SFPhoto} />
      </Card>
      <AboutMeCard
        icon={<SVGIcon icon={CodeIcon} stroke="accent" />}
        description="Redux, Zustand, GraphQL, Storybook, Material UI, Jest, React Testing Library, Github, Node.js, Express, MongoDB, PostgreSQL, Docker, AWS"
        title="Tech Stack"
      />
      <Card noPadding>
        <AboutMeImg src={TourismPhoto} />
      </Card>
      <AboutMeCard
        icon={<SVGIcon icon={GamingIcon} stroke="accent" />}
        description="Outside of work, I love spending time with my family and my dog. I'm into sports like swimming and football, and I also enjoy mixology—it’s fun to experiment and create new drinks. These hobbies keep things fresh and balanced in my life!"
        title="Interests"
      />
      <AboutMeCard
        icon={<SVGIcon icon={StudyIcon} fill="accent" />}
        description={[
          'I started studying Software Engineering at university while also working on various freelance projects to gain hands-on experience. Early on, I focused on frontend development, which sparked my interest in the field. After three years of university, the pandemic hit, and I had to leave my studies. Rather than seeing this as a setback, I saw it as an opportunity to dive deeper into the growing demand for developers. I transitioned to working full-time, and my background in Software Engineering made it relatively easy to switch to Fullstack Development. This shift allowed me to expand my skills and knowledge in both frontend and backend technologies. I specialized in JavaScript and TypeScript, which are now the core of my technology stack. Over time, I’ve honed my expertise in these areas, and today, I work as a Fullstack Developer with a strong focus on building scalable, efficient applications using modern tools and practices.',
        ]}
        title="My Story"
      />
    </AboutMeContainer>
  );
};

export default AboutMe;
