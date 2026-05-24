import type { Preview } from '@storybook/react-vite';
import { withThemeByDataAttribute } from '@storybook/addon-themes';
import '../src/styles/index.css';

const preview: Preview = {
  parameters: {
    layout: 'centered',
    backgrounds: { disable: true },
    a11y: {
      element: '#storybook-root',
      // Fail tests on a11y violations starting in Phase 6.
      test: 'error',
      options: {
        runOnly: {
          type: 'tag',
          values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'],
        },
      },
    },
    controls: { expanded: true },
  },
  decorators: [
    withThemeByDataAttribute({
      themes: { light: 'light', dark: 'dark' },
      defaultTheme: 'light',
      attributeName: 'data-theme',
    }),
    withThemeByDataAttribute({
      themes: {
        blue: 'blue',
        teal: 'teal',
        sun: 'sun',
        coral: 'coral',
      },
      defaultTheme: 'blue',
      attributeName: 'data-palette',
    }),
    withThemeByDataAttribute({
      themes: { compact: 'compact', regular: 'regular', comfy: 'comfy' },
      defaultTheme: 'regular',
      attributeName: 'data-density',
    }),
  ],
};

export default preview;
