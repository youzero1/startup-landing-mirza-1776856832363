import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'LaunchKit — Build Faster, Ship Smarter',
  description: 'The all-in-one platform for modern teams. Streamline your workflow, collaborate in real-time, and ship products your users will love.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
