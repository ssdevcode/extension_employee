/* eslint-disable global-require */

import ENGLISH_TRANSLATION from '../i18n/en.json';

// Add other supported locales...

const translations = {
    en: ENGLISH_TRANSLATION,
    // Add other supported locales...
};

export const getMessages = (userLocale) => {
    const baseMessages = ENGLISH_TRANSLATION.messages;
    const actionLanguage = userLocale.split(/[-_]/)[0];
    const localeMessages = translations[userLocale]?.messages || translations[actionLanguage]?.messages;

    return Object.assign({}, baseMessages, localeMessages || {});
};

