interface NotesLayoutProps {
  children: React.ReactNode;
  sidebar: React.ReactNode;
}

function NotesLayout({ children, sidebar }: NotesLayoutProps) {
  return (
    <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 md:grid-cols-[200px_1fr] md:gap-12 md:px-8 md:py-16">
      <aside className="h-fit md:sticky md:top-24">{sidebar}</aside>
      <div>{children}</div>
    </div>
  );
}

export default NotesLayout;
