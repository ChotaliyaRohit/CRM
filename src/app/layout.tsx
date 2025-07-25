import type { Metadata } from 'next';

import './globals.css';
import '../../public/scss/main.scss';
import { ConfigProvider } from 'antd/es';
import { Suspense } from 'react';

import Loader from '@/component/commons/loader/Loader';

import ErrorBoundary from '@/component/commons/errorBoundary';
import MainLayout from './layout/index';
import Providers from '@/redux/provider';

export const metadata: Metadata = {
  title: "Smart CRM",
  description: "By ACE Infoway",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {/* <ErrorBoundary> */}
        <ConfigProvider theme={{ hashed: false }}>
          <Providers>
            <Suspense fallback={<Loader />}>
              <MainLayout>{children}</MainLayout>
            </Suspense>
          </Providers>
        </ConfigProvider>
        {/* </ErrorBoundary> */}
      </body>
    </html>
  );
}
