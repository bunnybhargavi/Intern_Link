'use client';

import { useState, useEffect } from 'react';
import { formatDistanceToNow } from 'date-fns';

export function TimeAgo({ date }: { date: string }) {
  const [timeAgo, setTimeAgo] = useState('');

  useEffect(() => {
    setTimeAgo(formatDistanceToNow(new Date(date), { addSuffix: true }));
  }, [date]);

  if (!timeAgo) {
    return null;
  }

  return <span>{timeAgo}</span>;
}
