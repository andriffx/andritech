"use client";

import { AlertDialog } from "@animate-ui/react/primitives/radix-ui/alert-dialog";
import { deleteProject } from "../../actions";

export function DeleteProjectButton({ slug, name }: { slug: string; name: string }) {
  return (
    <AlertDialog.Root>
      <AlertDialog.Trigger className="button secondary-button danger-button">Delete project</AlertDialog.Trigger>
      <AlertDialog.Portal>
        <AlertDialog.Overlay className="dashboard-overlay" />
        <AlertDialog.Content className="admin-panel project-delete-dialog">
          <AlertDialog.Title>Delete {name}?</AlertDialog.Title>
          <AlertDialog.Description>The project and its uploaded images will be permanently deleted.</AlertDialog.Description>
          <form action={deleteProject.bind(null, slug)}>
            <AlertDialog.Cancel type="button" className="button secondary-button">Cancel</AlertDialog.Cancel>
            <button type="submit" className="button secondary-button danger-button">Delete permanently</button>
          </form>
        </AlertDialog.Content>
      </AlertDialog.Portal>
    </AlertDialog.Root>
  );
}
