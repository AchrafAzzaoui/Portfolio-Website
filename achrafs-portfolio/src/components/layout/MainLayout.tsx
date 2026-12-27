import { ReactNode } from "react";

interface MainLayoutProps {
  children: ReactNode;
}

export default function MainLayout({ children }: MainLayoutProps) {
  return (
    <main id="main-content" tabIndex={-1} className="w-full max-w-site mx-auto px-gutter pb-20">
      {children}
    </main>
  );
}
