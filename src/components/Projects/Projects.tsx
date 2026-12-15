import { useState } from 'react';
import { useTranslation } from 'react-i18next';
// @Components
import ProjectItem from './ProjectItem';
import type { ProjectView } from './ProjectItem';
import { tourRoute } from '../Tour/tours';

// @Gifs
import FashiImg from '@images/fashi.png';
import QRGeneratorGif from '@images/QRGenerator.gif';
import SalesforceGif from '@images/salesforce.gif';
import RevenueHuntGif from '@images/revenue-hunt.gif';
import ToosaGif from '@images/toosa.gif';
import BcpGif from '@images/bcp.gif';
import IdemGif from '@images/idem.gif';
import ZitoBoxGif from '@images/zito-box.gif';

// @Styles
import {
  Eyebrow,
  Header,
  Index,
  Lead,
  Preview,
  PreviewCaption,
  PreviewFrame,
  PreviewShot,
  Showcase,
  Title,
} from './Projects.styles';

const PROJECTS_LIST = [
  {
    title: 'Fashi — Virtual Try-On',
    kind: 'kindShopify',
    description:
      'Shopify app that lets shoppers see any garment on themselves from a single photo. Try-on and "build your look" run inside a theme-block widget, with usage analytics and purchase attribution for the merchant — no code to install.',
    technologies: [
      'React Router 7',
      'Shopify App Bridge',
      'Shopify Polaris',
      'Theme App Extension',
      'Prisma',
      'TypeScript',
      'Node.js',
    ],
    image: FashiImg,
    urls: [
      {
        name: '3D Showcase',
        url: `${import.meta.env.BASE_URL}fashi/index.html`,
      },
    ],
    position: 'center',
  },
  {
    title: 'RevenueHunt: Recommender Quiz',
    kind: 'kindShopify',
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
    kind: 'kindChrome',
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
    kind: 'kindSalesforce',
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
    position: 'right',
  },
  {
    title: 'Toosa',
    kind: 'kindPlatform',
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
    kind: 'kindPlatform',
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
    kind: 'kindPlatform',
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
    kind: 'kindPlatform',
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

// A guided tour opens inside the app; any other local page opens on its own,
// told which language is showing. Neither has a host worth printing.
const splitName = (
  title: string,
  t: (key: string) => string,
): { title: string; subtitle?: string } => {
  if (title.startsWith('Fashi')) return { title: 'Fashi', subtitle: t('tryon') };
  if (title.startsWith('RevenueHunt'))
    return { title: 'RevenueHunt', subtitle: t('quiz') };
  if (title.startsWith('Salesforce'))
    return { title: 'Salesforce', subtitle: 'AppExchange' };
  if (title.startsWith('BCP')) return { title: 'BCP', subtitle: 'Banca online' };
  return { title };
};

const toView = (
  project: (typeof PROJECTS_LIST)[number],
  index: number,
  t: (key: string) => string,
  language: string,
): ProjectView => {
  const url = project.urls[0].url;
  const isLocal = url.startsWith(import.meta.env.BASE_URL);
  const tour = tourRoute(url) ?? undefined;
  return {
    key: project.title,
    number: String(index + 1).padStart(2, '0'),
    // Short names so every one sets on a single line at display size; the
    // rest of the name moves to the line under it.
    ...splitName(project.title, t),
    kind: t(project.kind),
    href: tour ? `#${tour}` : isLocal ? `${url}?lang=${language}` : url,
    tour,
    host: isLocal ? undefined : new URL(url).host.replace(/^www\./, ''),
    cta: isLocal ? t('open3d') : undefined,
    image: project.image,
    position: project.position,
    technologies: project.technologies,
  };
};

const Projects = () => {
  const { t, i18n } = useTranslation();
  const [active, setActive] = useState(0);
  const views = PROJECTS_LIST.map((project, index) =>
    toView(project, index, t, i18n.language),
  );
  const current = views[active];

  return (
    <Showcase>
      <Header>
        <Eyebrow>
          {t('projectsEyebrow')} · {String(views.length).padStart(2, '0')}
        </Eyebrow>
        <Title>
          {t('selected')} <em>{t('projects')}</em>
        </Title>
        <Lead>{t('projectsLead')}</Lead>
      </Header>

      <Index>
        {views.map((view, index) => (
          <ProjectItem
            key={view.key}
            view={view}
            active={index === active}
            onActivate={() => setActive(index)}
          />
        ))}
      </Index>

      {/* Desktop only: one fixed stage the index drives on hover and focus. */}
      <Preview aria-hidden>
        <PreviewFrame>
          {views.map((view, index) => (
            <PreviewShot
              key={view.key}
              src={view.image}
              position={view.position}
              data-active={index === active}
              data-render={view.host ? undefined : 'true'}
              alt=""
            />
          ))}
        </PreviewFrame>
        <PreviewCaption>
          <span>{current.host ?? current.cta}</span>
          <b>{current.kind}</b>
        </PreviewCaption>
      </Preview>
    </Showcase>
  );
};

export default Projects;
