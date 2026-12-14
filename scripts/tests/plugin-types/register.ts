import { astro, type AstrolabePlugins } from 'iztro';

type Chart = ReturnType<typeof astro.bySolar>;

declare module 'iztro' {
  interface AstrolabePlugins {
    element(): string;
  }
}

function elementPlugin(this: Chart & AstrolabePlugins) {
  this.element = () => this.fiveElementsClass;
}

const { loadPlugin } = astro;
loadPlugin(elementPlugin);
