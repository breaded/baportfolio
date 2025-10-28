import CLContents from '@/contents/CL';
import HeaderImage from '@/contents/CL/HeaderImage';
import Page from '@/contents-layouts/Page';

function CL() {
  return (
    <Page
      frontMatter={{
        title: 'Continuous Learning',
        description: `Short notes on full-stack development and emerging technologies.`,
      }}
      headerImage={<HeaderImage />}
    >
      <CLContents />
    </Page>
  );
}

export default CL;
