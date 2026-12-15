import { useTranslation } from 'react-i18next';
import { useTheme } from '@emotion/react';
import { toast } from 'react-toastify';

export const useCopyToClipboard = () => {
  const { t } = useTranslation();
  const theme = useTheme();

  return async (text: string) => {
    if (!navigator?.clipboard) {
      toast.error(t('failed'), {
        theme: theme.colorMode,
      });
      return false;
    }
    try {
      await navigator.clipboard.writeText(text);
      toast(t('copied'), {
        theme: theme.colorMode,
        progressStyle: {
          backgroundColor: theme.palette.accent,
          backgroundImage: 'none',
        },
      });
      return true;
    } catch (error) {
      toast.error(t('failed'), {
        theme: theme.colorMode,
      });
    }
  };
};
