import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Content, fetchOneEntry, isPreviewing } from '@builder.io/sdk-react';
import { BUILDER_CUSTOM_COMPONENTS } from '../builder-registry';

const BUILDER_API_KEY = import.meta.env.VITE_BUILDER_PUBLIC_API_KEY;

export default function BuilderPage() {
  const location = useLocation();
  const [content, setContent] = useState(null);
  const [notFound, setNotFound] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    setNotFound(false);

    fetchOneEntry({
      model: 'page',
      apiKey: BUILDER_API_KEY,
      userAttributes: { urlPath: location.pathname },
    })
      .then((result) => {
        if (result) {
          setContent(result);
        } else {
          setNotFound(true);
        }
      })
      .finally(() => setLoading(false));
  }, [location.pathname]);

  if (!BUILDER_API_KEY) {
    return null;
  }

  if (loading) {
    return null;
  }

  if (notFound && !isPreviewing()) {
    return null;
  }

  return (
    <Content
      model="page"
      content={content}
      apiKey={BUILDER_API_KEY}
      customComponents={BUILDER_CUSTOM_COMPONENTS}
    />
  );
}
