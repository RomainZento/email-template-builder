declare module 'mjml-browser' {
  interface MjmlResult {
    html: string;
    json?: object;
    errors: Array<{
      line: number;
      message: string;
      tagName: string;
      formattedMessage: string;
    }>;
  }

  interface MjmlOptions {
    fonts?: Record<string, string>;
    keepComments?: boolean;
    beautify?: boolean;
    minify?: boolean;
    validationLevel?: 'strict' | 'soft' | 'skip';
    filePath?: string;
  }

  function mjml2html(mjml: string, options?: MjmlOptions): MjmlResult;
  export default mjml2html;
}
