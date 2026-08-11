import {
  QueryClient,
  HydrationBoundary,
  dehydrate,
} from "@tanstack/react-query";

import { getNote } from "@/lib/api";

import NoteDetailsClient from "./NoteDetails.client";
import { Metadata } from "next";

interface NoteProps {
  params: Promise<{ noteId: string }>;
}

export async function generateMetadata({
  params,
}: NoteProps): Promise<Metadata> {
  const { noteId } = await params;
  const note = await getNote(noteId);

  return {
    title: note.title,
    description: note.content,
    keywords: note.category.name,
    openGraph: {
      title: note.title,
      description: note.content,
      images: {
        url: "https://67af-176-37-50-208.ngrok-free.app/note.jpg",
        secureUrl: "https://67af-176-37-50-208.ngrok-free.app/note.jpg",
        type: "image/jpeg",
        width: 500,
        height: 400,
      },
      url: `https://67af-176-37-50-208.ngrok-free.app/notes/${note.id}`,
    },
  };
}

async function Note({ params }: NoteProps) {
  const { noteId } = await params;

  const queryClient = new QueryClient();

  await queryClient.prefetchQuery({
    queryKey: ["note", noteId],
    queryFn: () => getNote(noteId),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <NoteDetailsClient />
    </HydrationBoundary>
  );
}

export default Note;
