// Tagalog mode is disabled — all UI text is English.
// `tl` re-exports `en` so that any code or dev tool that toggles to the
// "tl" language gets the English dictionary instead of a separate translation.
export { en as tl } from './en';
