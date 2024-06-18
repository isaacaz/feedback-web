/* eslint-disable @typescript-eslint/no-explicit-any */
import html2canvas, { Options as HTML2CanvasOptions } from 'html2canvas';
import { Component, createRef, useCallback, useRef, useState } from 'react';
import FileSaver from 'file-saver';

export type UseGenerateImage<T extends HTMLElement = HTMLDivElement> = [
  (type: Extensions) => Promise<void>,
  {
    isLoading: boolean;
    ref: React.MutableRefObject<T | null>;
  },
];

export type UseGenerateImageArgs = {
  title: string;
  options?: HTML2CanvasOptions;
  quality?: number;
  type?: "image/png" | "image/jpg" | "image/svg+xml;charset=utf-8";
  onlySvg?: boolean;
};


export const extensions = {
  png: 'image/png',
  jpg: 'image/jpg',
  svg: 'image/svg+xml;charset=utf-8',
}

export type Extensions = "png" | "jpg" | "svg";

/**
 * @param {{options: HTML2CanvasOptions, type: string, quality: number}} [args] Optional arguments.
 * @param {HTML2CanvasOptions} [args.options] An html2canvas Options object.
 * @param {number} [args.quality] Applies if the type is an image format that supports variable quality (such as "image/jpeg"), and is a number in the range 0.0 to 1.0 inclusive indicating the desired quality level for the resulting image.
 * @param {string} [args.type] Controls the type of the image to be returned (e.g. PNG or JPEG). The default is "image/png"; that type is also used if the given type isn't supported.
 *
 * [Reference: html.spec.whatwg.org](https://html.spec.whatwg.org/multipage/canvas.html#dom-canvas-todataurl-dev)
 */
export function useGenerateImage<T extends HTMLElement = HTMLDivElement>(
  args?: UseGenerateImageArgs
): UseGenerateImage<T> {
  const ref = useRef<T>(null);
  const [isLoading, setIsLoading] = useState(false);

  const generateImage = useCallback(async (extension: Extensions = "jpg") => {
    if (ref?.current) {
      setIsLoading(true);

      return await html2canvas(ref.current as HTMLElement, {
        logging: false,
        ...args?.options,
      }).then(async (canvas: HTMLCanvasElement) => {

        const type = extensions[extension];
        let img: any = null;

        if (extension === "svg") {
          let element: any = ref.current;

          if (element) {
            if (!args?.onlySvg) await applyInlineStyles(element);
            if (args?.onlySvg) element = element.querySelector('svg') as Element;

            const svgURL = new XMLSerializer().serializeToString(element);
            img = new Blob([svgURL], { type });


          }
        }
        else img = canvas.toDataURL(type, args?.quality);

        if (!img) return console.error("Error generating image");

        FileSaver.saveAs(img, `${args?.title}.${extension}`);
        setIsLoading(false);
      });
    }
  }, [args]);

  return [
    generateImage,
    {
      ref,
      isLoading,
    },
  ];
}

export type UseGenerateSvg<T extends HTMLElement = HTMLDivElement> = [
  () => void,
  {
    isLoading: boolean;
    ref: React.MutableRefObject<T | null>;
  },
];

export function useGenerateSvg<T extends HTMLElement = HTMLDivElement>(): UseGenerateSvg<T> {
  const ref = useRef<T>(null);
  const [isLoading, setIsLoading] = useState(false);

  const generateSvg = useCallback(() => {
    if (ref?.current) {
      setIsLoading(true);

      const element = ref.current;

      if (element) {
        applyInlineStyles(element);
        const svgURL = new XMLSerializer().serializeToString(element);
        const svgBlob = new Blob([svgURL], { type: 'image/svg+xml;charset=utf-8' });

        FileSaver.saveAs(svgBlob, 'Hello.svg');
      }

      setIsLoading(false);
    }
  }, []);

  return [
    generateSvg,
    {
      ref,
      isLoading,
    },
  ];
}

// Aplica los estilos en línea al elemento SVG y sus hijos
function applyInlineStyles(element: Element) {
  return new Promise((resolve) => {
    const sheets = document.styleSheets;
    const cssRules = [];

    for (let i = 0; i < sheets.length; i++) {
      try {
        const sheet = sheets[i] as CSSStyleSheet;
        if (sheet.cssRules) {
          for (let j = 0; j < sheet.cssRules.length; j++) {
            const rule = sheet.cssRules[j] as CSSStyleRule;
            cssRules.push(rule);
          }
        }
      } catch (e) {
        console.warn('Error accessing stylesheet:', e);
      }
    }

    const elements = element.querySelectorAll('*');
    elements.forEach(el => {
      const style = window.getComputedStyle(el);
      for (let i = 0; i < style.length; i++) {
        const prop = style[i];
        (el as HTMLElement).style.setProperty(prop, style.getPropertyValue(prop));
      }
    });

    resolve(true);
  })
}

export type UseCurrentPng = [
  () => Promise<string | undefined>,
  {
    isLoading: boolean;
    ref: React.MutableRefObject<any>;
  },
];

/**
 * @param options - optional html2canvas Options object
 */
export function useCurrentPng(options?: Partial<HTML2CanvasOptions>): UseCurrentPng {
  const ref = useRef<any>();
  const [isLoading, setIsLoading] = useState(false);

  const getPng = useCallback(async () => {
    if (ref?.current?.container) {
      setIsLoading(true);

      return await html2canvas(ref.current.container as HTMLElement, {
        logging: false,
        ...options,
      }).then((canvas: any) => {
        setIsLoading(false);
        return canvas.toDataURL('image/png', 1.0);
      });
    }
  }, [options]);

  return [
    getPng,
    {
      ref,
      isLoading,
    },
  ];
}

export interface CurrentPngProps {
  chartRef: React.RefObject<any>;
  getPng: (options?: Partial<HTML2CanvasOptions>) => Promise<string | undefined>;
  isLoading: boolean;
}

interface Props {
  children: (props: CurrentPngProps) => React.ReactNode;
}

interface State {
  isLoading: boolean;
}

export class CurrentPng extends Component<Props, State> {
  private chartRef = createRef<any>();

  state: State = {
    isLoading: false,
  };

  getPng = async (options?: Partial<HTML2CanvasOptions>) => {
    if (this.chartRef.current?.container) {
      this.setState({ isLoading: true });

      return await html2canvas(this.chartRef.current.container as HTMLElement, {
        ...options,
      }).then((canvas: any) => {
        this.setState({ isLoading: false });
        return canvas.toDataURL('image/png', 1.0);
      });
    }
  };

  render() {
    return this.props.children({
      chartRef: this.chartRef,
      getPng: this.getPng,
      isLoading: this.state.isLoading,
    });
  }
}