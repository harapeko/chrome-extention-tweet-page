export interface PDFDocumentLoadingTask {
  promise: Promise<PDFDocumentProxy>
  destroy(): Promise<void>
}

export interface PDFDocumentProxy {
  getMetadata(): Promise<{ info: Record<string, unknown> }>
  getPage(pageNumber: number): Promise<PDFPageProxy>
}

export interface PDFPageProxy {
  getTextContent(): Promise<{ items: unknown[] }>
  cleanup(): void
}

export const GlobalWorkerOptions: {
  workerSrc: string
}

export function getDocument(options: {
  data: Uint8Array
  isEvalSupported?: boolean
}): PDFDocumentLoadingTask
