import type { Metadata } from 'next';
import '../globals.css';

export const metadata: Metadata = {
  title: 'FinEdge AI - Financial Education Platform',
  description: 'AI-Powered Financial Learning Platform',
};

export default function EdTechLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
