import '../globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: { default: 'Graphic Designer Portfolio', template: '%s | Portfolio' },
  description: '그래픽 디자이너 포트폴리오',
};

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return <html lang="ko"><body>{children}</body></html>;
}
