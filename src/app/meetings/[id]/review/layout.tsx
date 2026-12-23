import { Suspense } from 'react';

export default function ReviewLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<p className="p-6 text-sm">Đang tải nội dung rà soát...</p>}>
      {children}
    </Suspense>
  );
}
