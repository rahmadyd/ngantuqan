"use client";

import { useActionState, useState, startTransition } from "react";
import { Field } from "./entity-form";
import type { FieldConfig, MediaAsset } from "./field-config";
import { MediaField } from "./media-field";
import { Button } from "@/components/ui/button";
import type { AdminActionState } from "@/lib/actions/admin-state";
import { initialAdminState } from "@/lib/actions/admin-state";

export function PageSectionForm({ action, label, page, fields, visible, image, assets = [] }: {
  action: (state: AdminActionState, data: FormData) => Promise<AdminActionState>;
  label: string;
  page: string;
  fields: FieldConfig[];
  visible: boolean;
  image?: string;
  assets?: MediaAsset[];
}) {
  const [state, dispatch, pending] = useActionState(action, initialAdminState);
  const [hasImage, setHasImage] = useState(Boolean(image));
  const [uploading, setUploading] = useState(false);
  const [shown, setShown] = useState(visible);
  const [edited, setEdited] = useState(false);
  const isImage = image !== undefined;
  return (
    <form data-admin-form className="space-y-5 px-4 pb-6 sm:px-6"
      onChange={() => setEdited(true)}
      onSubmit={event => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        setEdited(false);
        startTransition(() => dispatch(data));
      }}
    >
      {isImage && (
        <MediaField id="featured-image" name="image" label="Image after Workflow"
          value={image ?? ""} assets={assets} fit="contain"
          help="Choose or upload your artwork, then turn on visibility. Removing it here keeps the file in Media Library."
          onUploading={setUploading}
          onChange={path => {
            setHasImage(Boolean(path));
            if (!path) setShown(false);
            setEdited(true);
          }}
        />
      )}
      <label className="flex min-h-11 items-center gap-3 text-sm">
        <input type="checkbox" name="visible" className="size-5 accent-primary"
          disabled={isImage && !hasImage} checked={shown}
          onChange={event => setShown(event.target.checked)} />
        Show {label} on {page}
      </label>
      <div className="grid gap-5 md:grid-cols-2">
        {fields.map(field => <Field key={field.name} field={field} error={state.fieldErrors[field.name]} />)}
      </div>
      <div className="flex flex-wrap items-center gap-4 border-t border-border pt-5">
        <Button type="submit" disabled={pending || uploading}>{pending ? "Saving…" : "Save changes"}</Button>
        <span role="status" className={state.status === "error" && !edited ? "text-danger" : "text-muted-foreground"}>
          {edited ? "Unsaved changes" : pending ? "" : state.message}
        </span>
      </div>
    </form>
  );
}
