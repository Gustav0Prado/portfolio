export {};

declare module "vue" {
  interface ComponentCustomProperties {
    $links: {
      email: string;
      linkedin: string;
      github: string;
    };
    $projects: Project[];
  }
}

export { };
