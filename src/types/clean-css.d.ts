declare module "clean-css" {
  export default class CleanCSS {
    constructor(options?: Record<string, unknown>);
    minify(source: string): { styles: string; errors: string[] };
  }
}