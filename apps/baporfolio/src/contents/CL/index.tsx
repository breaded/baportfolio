import clsx from 'clsx';

import Contents from '@/contents/CL/Contents.mdx';

function CLContents() {
  return (
    <div className={clsx('content-wrapper mdx-contents')}>
      <Contents />
    </div>
  );
}

export default CLContents;
