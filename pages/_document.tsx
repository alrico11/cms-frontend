import Document, { Html, Head, Main, NextScript } from 'next/document';

class CMSDocument extends Document {
  render() {
    return (
      <Html lang="en">
        <Head />
        <body style={{ margin: 0, padding: 0 }}>
          <Main />
          <NextScript />
        </body>
      </Html>
    );
  }
}

export default CMSDocument;
