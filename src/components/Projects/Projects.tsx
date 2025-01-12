// @Components
import ProjectItem from './ProjectItem';

// @Gifs
import QRGeneratorGif from '@images/QRGenerator.gif';
import SalesforceGif from '@images/salesforce.gif';
import RevenueHuntGif from '@images/revenue-hunt.gif';
import ToosaGif from '@images/toosa.gif';
import BcpGif from '@images/bcp.gif';
import IdemGif from '@images/idem.gif';
import ZitoBoxGif from '@images/zito-box.gif';

// @Styles
import { CardContainer } from '@commonComponents/Card/Card.styles';

const PROJECTS_LIST = [
  {
    title: 'RevenueHunt: Recommender Quiz',
    description:
      'Shopify extension that allows you to create a quiz to recommend products, collections, etc. to your customers.',
    technologies: [
      'React',
      'Remix',
      'Shopify Polaris',
      'Shopify Hydrogen',
      'Vite',
      'Node.js',
      'PostgreSQL',
    ],
    image: RevenueHuntGif,
    urls: [
      {
        name: 'RevenueHunt',
        url: 'https://apps.shopify.com/product-recommendation-quiz-revenuehunt?show_store_picker=1',
      },
    ],
    position: 'left',
  },
  {
    title: 'QRGenerator',
    description:
      'Chrome extension that allows you to generate and customize QR codes for your business.',
    technologies: ['React', 'Emotion', 'Vite'],
    image: QRGeneratorGif,
    urls: [
      {
        name: 'Chrome Store',
        url: 'https://chromewebstore.google.com/detail/qr-generator/iopnmogmnkjlcndnpabhgaljdlknadbe?hl=es',
      },
      {
        name: 'Github',
        url: 'https://github.com/eduardodediosp96/QRGenerator',
      },
    ],
    position: 'right',
  },
  {
    title: 'Salesforce Appexchange',
    description:
      'A Salesforce Appexchange app that allows you to create and manage your own apps for Salesforce platform.',
    technologies: [
      'Lightning Web Components (LWC)',
      'Salesforce',
      'Node.js',
      'Typescript',
      'Nest.js',
    ],
    image: SalesforceGif,
    urls: [
      {
        name: 'Salesforce Appexchange',
        url: 'https://appexchange.salesforce.com/',
      },
    ],
    position: 'rigth',
  },
  {
    title: 'Toosa',
    description:
      'Platform for influencers to manage their campaigns and track their performance.',
    technologies: [
      'React',
      'webpack',
      'styled-components',
      'Storybook',
      'material-ui',
    ],
    image: ToosaGif,
    urls: [{ name: 'Toosa', url: 'https://www.toosa.com/' }],
    position: 'left',
  },
  {
    title: 'BCP Banca online',
    description:
      'Online banking platform for BCP Banca, a most popular peruvian bank.',
    technologies: ['React', 'Emotion', 'Material-UI', 'webpack'],
    image: BcpGif,
    urls: [
      {
        name: 'BCP Login',
        url: 'https://loginunico.viabcp.com/#/tarjeta-sesion',
      },
    ],
    position: 'center',
  },
  {
    title: 'ZitoBox',
    description:
      'Gaming platform for the ZitoBox company, a company that provides international gaming services.',
    technologies: ['PHP', 'Larabel', 'Node.js'],
    image: ZitoBoxGif,
    urls: [
      {
        name: 'ZitoBox',
        url: 'https://zitobox.com/',
      },
    ],
    position: 'center',
  },
  {
    title: 'Idem',
    description:
      'Educational platform for the Idem company, a company that provides educational services.',
    technologies: ['Vue', 'Vuetify', 'webpack'],
    image: IdemGif,
    urls: [
      {
        name: 'Idem',
        url: 'https://idem.org.pe',
      },
      {
        name: 'BitBucket',
        url: 'https://github.com/eduardodediosp96/idem-template',
      },
    ],
    position: 'center',
  },
] as const;

const Projects = () => {
  return (
    <CardContainer>
      {PROJECTS_LIST.map((project) => (
        <ProjectItem key={project.title} {...project} urls={project.urls} />
      ))}
    </CardContainer>
  );
};

export default Projects;
