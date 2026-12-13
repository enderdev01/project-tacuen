declare module "cloudflare:workers" {
  interface ImagePipeline {
    transform(options: Record<string, number | string>): ImagePipeline;
    output(options: { format: string }): Promise<{ response(): Response }>;
  }
  export const env: {
    IMAGES: { input(stream: ReadableStream): ImagePipeline };
  };
}
