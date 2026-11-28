import "vuetify/styles";
import "@mdi/font/css/materialdesignicons.css";

import { createVuetify } from "vuetify";
import * as components from "vuetify/components";
import * as directives from "vuetify/directives";

const vuetify = createVuetify({
  components,
  directives,
  theme: {
    defaultTheme: "dark",
    themes: {
      dark: {
        dark: true,
        colors: {
          background: "#07060F",
          surface: "#1A1250",
          "surface-variant": "#120D38",
          primary: "#00A3FF",
          "on-primary": "#04101A",
          secondary: "#5A4EE6",
          info: "#00A3FF",
          "on-background": "#F4F3FF",
          "on-surface": "#F4F3FF",
        },
      },
    },
  },
});

export default vuetify;
