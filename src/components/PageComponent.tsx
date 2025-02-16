import { Header } from "@/components/Header";

interface PageComponentProps {
  children: React.ReactNode;
  title: string;
  description: string;
}

export default function PageComponent({
  children,
  title,
  description,
}: PageComponentProps) {
  return (
    <>
      <Header title={title} description={description} />

      {children}
    </>
  );
}
