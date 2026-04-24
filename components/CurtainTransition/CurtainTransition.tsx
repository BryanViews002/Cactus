'use client';

import { useEffect, useState } from 'react';

export default function CurtainTransition() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 1100);
    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return <div className="curtain" aria-hidden="true" />;
}
