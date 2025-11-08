'use client';

import * as React from 'react';
import { I18nextProvider } from 'react-i18next';
import i18n from './i18n';

export function I18nProvider({ children }: { children: React.ReactNode }) {
  return React.createElement(I18nextProvider, { i18n }, children);
}

export { useTranslation } from 'react-i18next';