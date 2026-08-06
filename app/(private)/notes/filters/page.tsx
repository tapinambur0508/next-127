import { redirect } from "next/navigation";

function NotesFilters() {
  redirect("/notes/filters/all");

  return null;
}

export default NotesFilters;
