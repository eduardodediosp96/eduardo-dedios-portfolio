import { useTranslation } from 'react-i18next';
// @Images
import SFPhoto from '@images/sf-photo.jpg';
import TourismPhoto from '@images/tourism-photo.jpg';
import DogPhoto from '@images/dog-photo.jpg';

// @Styles
import {
  AboutGrid,
  CellHeading,
  CellIcon,
  CellList,
  CellText,
  InfoCell,
  PhotoCell,
} from './AboutMe.styles';

const AboutMe = () => {
  const { t } = useTranslation();
  return (
    <AboutGrid>
      <PhotoCell area="photo1" src={DogPhoto} />

      <InfoCell area="card1">
        <CellIcon>◆</CellIcon>
        <CellHeading>{t('role')}</CellHeading>
        <CellList>
          React · Angular · Vue · SolidJS
          <br />
          JavaScript · TypeScript · Rust · Python
        </CellList>
      </InfoCell>

      <PhotoCell area="photo2" src={SFPhoto} />

      <InfoCell area="card2">
        <CellIcon>▲</CellIcon>
        <CellHeading>{t('tech')}</CellHeading>
        <CellText>
          Redux, Zustand, GraphQL, Storybook, Material UI, Jest, React Testing
          Library, GitHub, Node.js, Express, MongoDB, PostgreSQL, Docker, AWS.
        </CellText>
      </InfoCell>

      <PhotoCell area="photo3" src={TourismPhoto} />

      <InfoCell area="card3">
        <CellIcon>✦</CellIcon>
        <CellHeading>{t('interests')}</CellHeading>
        <CellText>{t('life')}</CellText>
      </InfoCell>

      <InfoCell area="card4">
        <CellIcon>■</CellIcon>
        <CellHeading>{t('story')}</CellHeading>
        <CellText>{t('path')}</CellText>
      </InfoCell>
    </AboutGrid>
  );
};

export default AboutMe;
