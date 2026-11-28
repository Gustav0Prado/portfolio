import { createApp } from "vue";
import App from "./App.vue";
import router from "./router";
import vuetify from "./plugins/vuetify";

// Tailwind
import "./style.css";

const app = createApp(App);

app.use(router);
app.use(vuetify);

app.config.globalProperties.$links = {
  email: "guprado.silva@gmail.com",
  linkedin: "https://www.linkedin.com/in/gustavo-do-prado-silva-92b5931b4/",
  github: "https://github.com/Gustav0Prado"
};

app.config.globalProperties.$projects = [
  {
    "name": "MusicPort",
    "description": "Scripts to compare YT Music and Spotify playlists after synchronizing playlists using an external script or server",
    "image": "none",
    "frameworks": ["Python", "Shell"],
    "link": "github.com"
  },
  {
    "name": "deploy_docker",
    "description": "Exemplos para explicação e estudo de Deploy com Nginx e Docker",
    "image": "none",
    "frameworks": ["Dockerfile", "Shell"],
    "link": "github.com"
  },
  {
    "name": "placeholder",
    "description": "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris pellentesque",
    "image": "none",
    "frameworks": ["ABC", "DEF"],
    "link": "github.com"
  },
];

app.mount("#app");
