export interface ScanPage {
  id: string;
  originalUri: string;
  croppedUri?: string;
  enhancedUri?: string;
  filter: ScanFilter;
}

export type ScanFilter =
  | 'original'
  | 'enhanced'
  | 'grayscale'
  | 'blackAndWhite'
  | 'highContrast';

export interface ScanSession {
  id: string;
  pages: ScanPage[];
  createdAt: number;
}
