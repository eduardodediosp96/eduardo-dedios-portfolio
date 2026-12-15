import { useEffect, useRef } from 'react';
import { chapters, chapterUrl, type Chapter } from '../../Home/chapters';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import LanguagePicker from './LanguagePicker';
// @Constants
import { routes } from '@constants/routes';

// @Hooks
import { useCopyToClipboard } from '@hooks/useCopyToClipboard';

// @Components

import Toggle from '@commonComponents/Toggle/Toggle';

// @Styles
import {
  Brand,
  BrandName,
  BrandRole,
  BrandText,
  Divider,
  Foot,
  Monogram,
  Nav,
  NavCount,
  NavIndex,
  NavItem,
  SectionLabel,
  SidebarContainer,
  Socials,
  SocialLink,
  ToggleRow,
} from './Sidebar.styles';

type SidebarProps = {
  chapter?: Chapter;
  colorMode: 'light' | 'dark';
  handleUpdateColorMode: (colorMode: 'light' | 'dark') => void;
};

const NAV_COUNTS: Record<string, string> = {
  '/projects': '08',
};

const EMAIL = 'eduardodediosp96@gmail.com';

const Sidebar = ({
  chapter,
  colorMode,
  handleUpdateColorMode,
}: SidebarProps) => {
  const { t } = useTranslation();
  const copyToClipboard = useCopyToClipboard();
  const nav = useRef<HTMLElement>(null);
  useEffect(() => {
    if (chapter)
      nav.current
        ?.querySelector('[aria-current=step]')
        ?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }, [chapter]);
  const isDark = colorMode === 'dark';

  return (
    <SidebarContainer>
      <Brand>
        <Monogram>ED</Monogram>
        <BrandText>
          <BrandName>Eduardo Dedios</BrandName>
          <BrandRole>{t('role')}</BrandRole>
        </BrandText>
      </Brand>

      <Divider />
      <SectionLabel>{t(chapter ? 'chapters.label' : 'menu')}</SectionLabel>

      <Nav ref={nav}>
        {chapter &&
          chapters.map((id, index) => (
            <Link
              key={id}
              to={chapterUrl(id)}
              aria-current={chapter === id ? 'step' : undefined}
              className="chapter"
            >
              <NavIndex>{String(index + 1).padStart(2, '0')}</NavIndex>
              {t('chapters.' + id)}
            </Link>
          ))}
        {routes
          .filter((route) => !chapter || route.href !== '/')
          .map((section) => (
            <NavItem
              key={section.order}
              to={section.href}
              end={section.href === '/'}
            >
              {!chapter && (
                <NavIndex>
                  {String(section.order + 1).padStart(2, '0')}
                </NavIndex>
              )}
              {t(section.title)}
              {NAV_COUNTS[section.href] && (
                <NavCount>{NAV_COUNTS[section.href]}</NavCount>
              )}
            </NavItem>
          ))}
      </Nav>

      <Foot>
        <SectionLabel>{t('social')}</SectionLabel>
        <Socials>
          <SocialLink
            href="https://github.com/eduardodediosp96"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            GitHub<span className="mark">↗</span>
          </SocialLink>
          <SocialLink
            href="https://www.linkedin.com/in/eduardo-dedios-a480151a6/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            LinkedIn<span className="mark">↗</span>
          </SocialLink>
          <SocialLink
            as="button"
            type="button"
            onClick={() => copyToClipboard(EMAIL)}
            aria-label={t('copy')}
          >
            {t('copy')}
            <span className="mark">⧉</span>
          </SocialLink>
        </Socials>
        <LanguagePicker />
        <ToggleRow>
          <Toggle
            checked={isDark}
            onChange={(checked) =>
              handleUpdateColorMode(checked ? 'dark' : 'light')
            }
            ariaLabel={t('toggle')}
            label={t(isDark ? 'dark' : 'light')}
          />
        </ToggleRow>
      </Foot>
    </SidebarContainer>
  );
};

export default Sidebar;
