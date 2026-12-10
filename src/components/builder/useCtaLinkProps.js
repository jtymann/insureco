import { useNavigate } from 'react-router-dom';

// Internal paths use client-side routing; external, tel: and mailto: links use plain hrefs.
export default function useCtaLinkProps(url) {
  const navigate = useNavigate();
  if (!url) return {};
  const isInternal = url.startsWith('/') && !url.startsWith('//');
  if (!isInternal) return { href: url };
  return {
    href: url,
    onClick: (event) => {
      event.preventDefault();
      navigate(url);
    },
  };
}
