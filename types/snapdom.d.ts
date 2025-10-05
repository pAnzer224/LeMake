declare module "snapdom" {
  export interface SnapdomOptions {
    width?: number;
    height?: number;
    pixelRatio?: number;
    backgroundColor?: string;
    style?: Record<string, string>;
    filter?: (node: HTMLElement) => boolean;
    quality?: number;
  }

  export function toCanvas(
    node: HTMLElement,
    options?: SnapdomOptions
  ): Promise<HTMLCanvasElement>;

  export function toPng(
    node: HTMLElement,
    options?: SnapdomOptions
  ): Promise<string>;

  export function toJpeg(
    node: HTMLElement,
    options?: SnapdomOptions
  ): Promise<string>;

  export function toBlob(
    node: HTMLElement,
    options?: SnapdomOptions
  ): Promise<Blob>;

  export function toPixelData(
    node: HTMLElement,
    options?: SnapdomOptions
  ): Promise<Uint8ClampedArray>;

  export function toSvg(
    node: HTMLElement,
    options?: SnapdomOptions
  ): Promise<string>;
}
