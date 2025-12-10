
'use client';
import { useEffect, useState } from 'react';
import { builder, BuilderComponent } from '@builder.io/react';

builder.init(process.env.NEXT_PUBLIC_BUILDER_API_KEY);

export default function BuilderClient({ url }) {
  const [content, setContent] = useState(null);
  const finalUrl = url || (typeof window !== 'undefined' ? window.location.pathname : '/');

  useEffect(() => {
    builder.get('page', { url: finalUrl }).toPromise().then(setContent);
  }, [finalUrl]);

  if (!content) return <div>Carregando...</div>;

  return <BuilderComponent model="page" content={content} />;
}
