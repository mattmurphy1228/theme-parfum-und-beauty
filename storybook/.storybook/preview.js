import "../reset.css";
import "../base.css";
import "../scrollbar.css";
import "../form.css";

export const parameters = { layout: "fullscreen" };

/** @type { import('@storybook/html').Preview } */
const preview = {
  parameters: {
    layout: "fullscreen",
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    viewport: {
      viewports: {
        smallMobile: {
          name: 'Small Mobile (320px)',
          styles: {
            width: '320px',
            height: '100%',
          },
        },
        mobile: {
          name: 'Mobile (375px)',
          styles: {
            width: '375px',
            height: '100%',
          },
        },
        largeMobile: {
          name: 'Large Mobile (425px)',
          styles: {
            width: '425px',
            height: '100%',
          },
        },
        tablet: {
          name: 'Tablet (768px)',
          styles: {
            width: '768px',
            height: '100%',
          },
        },
        smallDesktop: {
          name: 'Small Desktop (1024px)',
          styles: {
            width: '1024px',
            height: '100%',
          },
        },
        desktop: {
          name: 'Desktop (1280px)',
          styles: {
            width: '1280px',
            height: '100%',
          },
        },
        largeDesktop: {
          name: 'Large Desktop (1440px)',
          styles: {
            width: '1440px',
            height: '100%',
          },
        },
        extraLargeDesktop: {
          name: 'Extra Large Desktop (1920px)',
          styles: {
            width: '1920px',
            height: '100%',
          },
        },
      },
    },
  },
};

export default preview;
