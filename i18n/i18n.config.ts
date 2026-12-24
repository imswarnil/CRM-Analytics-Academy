export default defineI18nConfig(() => ({
  legacy: false,
  // English is the only locale (i18n/locales/en.json).
  fallbackLocale: 'en',
  fallbackWarn: false,
  missingWarn: false
}))
