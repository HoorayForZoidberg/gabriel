export type Locale = "en" | "fr" | "es";

/** Values plugged into `{placeholder}` slots when resolving a message. */
export type TranslationVars = Record<string, string | number>;
