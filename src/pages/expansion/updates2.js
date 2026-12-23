import React, { useEffect } from 'react';
import UpdatesPage from './updates';
import { draftPosts } from './draftPosts';
import { posts } from './posts';

const previewPosts = [...draftPosts, ...posts];

// Unlinked committee preview of the Updates page, including unapproved posts.
const UpdatesPreviewPage = () => {
  useEffect(() => {
    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex, nofollow';
    document.head.appendChild(meta);
    return () => {
      document.head.removeChild(meta);
    };
  }, []);

  return <UpdatesPage items={previewPosts} />;
};

export default UpdatesPreviewPage;
