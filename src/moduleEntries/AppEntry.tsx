import React from 'react';
import App from '../App';
import { useChromeLocale } from '@redhat-cloud-services/frontend-components/useChromeLocale';
import { IntlMessagesProvider } from '../i18n';

const AppRoot: React.FC<{ layoutType?: string }> = ({ layoutType }) => {
  const locale = useChromeLocale() ?? 'en';
  return (
    <IntlMessagesProvider locale={locale}>
      <App layoutType={layoutType} />
    </IntlMessagesProvider>
  );
};

export default AppRoot;
