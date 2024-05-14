import { Navbar } from "@/components/admin-panel/navbar";
import BreadCrumb from "../custom/breadcrumb";

interface ContentLayoutProps {
  title: string;
  children: React.ReactNode;
  breadcrumbItems?: { title: string; link: string }[];
}

export function ContentLayout({
  title,
  children,
  breadcrumbItems,
}: ContentLayoutProps) {
  return (
    <div>
      <Navbar title={title} />
      <div className="container pt-8 pb-8 px-4 sm:px-8 ">
        {breadcrumbItems && <BreadCrumb items={breadcrumbItems} />}

        <main className="p-8 mt-8 rounded-lg border bg-card text-card-foreground shadow-sm">
          {children}
        </main>
      </div>
    </div>
  );
}
