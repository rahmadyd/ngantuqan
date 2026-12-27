"use client";

import { useActionState } from "react";
import { saveAvailability } from "@/lib/actions/admin-availability";
import {
  initialAdminState,
  type AdminActionState,
} from "@/lib/actions/admin-state";
import {
  AVAILABILITY_PAGES,
  type SiteAvailability,
} from "@/lib/availability-catalog";
import { ToggleSwitch } from "@/components/admin/toggle-switch";
import { Button } from "@/components/ui/button";
import { Alert } from "@/components/ui/feedback";
import { Input, Label, Textarea } from "@/components/ui/input";

export function AvailabilityForm({
  initial,
}: {
  initial: SiteAvailability;
}) {
  const [state, formAction, pending] = useActionState<AdminActionState, FormData>(
    saveAvailability,
    initialAdminState,
  );

  return (
    <form action={formAction} className="space-y-6">
      {state.message ? (
        <Alert variant={state.status === "error" ? "danger" : "success"}>
          {state.message}
        </Alert>
      ) : null}

      <section className="rounded-lg border border-border bg-surface p-6 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="font-display text-lg font-semibold">Maintenance mode</h2>
            <p className="mt-1 max-w-xl text-xs text-muted-foreground">
              While maintenance mode is on, every public page sends visitors
              here. The admin dashboard keeps working, so you can switch it back
              off when the update is done.
            </p>
          </div>
        </div>

        <div className="mt-5">
          <ToggleSwitch
            id="maintenance-enabled"
            name="maintenance_enabled"
            label="Enable maintenance mode"
            help="The site is hidden from visitors until you turn this off."
            defaultChecked={initial.maintenance.enabled}
          />
        </div>

        {state.fieldErrors.maintenance_title ? (
          <p className="mt-4 text-xs font-medium text-danger">
            {state.fieldErrors.maintenance_title}
          </p>
        ) : null}

        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <div className="md:col-span-2">
            <Label htmlFor="maintenance-title">Maintenance title</Label>
            <div className="mt-1.5">
              <Input
                id="maintenance-title"
                name="maintenance_title"
                defaultValue={initial.maintenance.title}
                aria-invalid={Boolean(state.fieldErrors.maintenance_title)}
              />
            </div>
          </div>

          <div className="md:col-span-2">
            <Label htmlFor="maintenance-message">Maintenance message</Label>
            <div className="mt-1.5">
              <Textarea
                id="maintenance-message"
                name="maintenance_message"
                rows={3}
                defaultValue={initial.maintenance.message}
                aria-invalid={Boolean(state.fieldErrors.maintenance_message)}
              />
            </div>
          </div>

          <div className="md:col-span-2 border-t border-border pt-5">
            <p className="font-label text-xs font-medium tracking-[0.06em] text-muted-foreground uppercase">
              Indonesian translation
            </p>
          </div>

          <div className="md:col-span-2">
            <Label htmlFor="maintenance-title-id">Maintenance title (Indonesian)</Label>
            <div className="mt-1.5">
              <Input
                id="maintenance-title-id"
                name="tr_id_maintenance_title"
                defaultValue={initial.maintenance.translations.id.title}
              />
            </div>
          </div>

          <div className="md:col-span-2">
            <Label htmlFor="maintenance-message-id">
              Maintenance message (Indonesian)
            </Label>
            <div className="mt-1.5">
              <Textarea
                id="maintenance-message-id"
                name="tr_id_maintenance_message"
                rows={3}
                defaultValue={initial.maintenance.translations.id.message}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="rounded-lg border border-border bg-surface shadow-sm">
        <div className="border-b border-border px-6 py-4">
          <h2 className="font-display text-lg font-semibold">Public pages</h2>
          <p className="mt-1 max-w-xl text-xs text-muted-foreground">
            Turn a page off to show a short notice instead of its content. The
            rest of the site stays open.
          </p>
        </div>

        <ul className="divide-y divide-border">
          {AVAILABILITY_PAGES.map((page) => (
            <li
              key={page.key}
              className="flex items-start justify-between gap-4 px-6 py-4"
            >
              <div className="min-w-0">
                <p className="font-label text-sm font-medium text-text">
                  {page.label}{" "}
                  <code className="rounded-sm bg-surface-sunken px-1.5 py-0.5 font-label text-xs text-muted-foreground">
                    {page.path}
                  </code>
                </p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {page.description}
                </p>
              </div>
              <ToggleSwitch
                id={`page-${page.key}`}
                name={`page_${page.key}`}
                label={`Toggle ${page.label}`}
                defaultChecked={initial.pages[page.key]}
                showLabel={false}
              />
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-lg border border-border bg-surface p-6 shadow-sm">
        <h2 className="mb-4 font-display text-lg font-semibold">Navigation</h2>
        <ToggleSwitch
          id="show-shop-shortcut"
          name="show_shop_shortcut"
          label="Show Shop shortcut"
          help="Show the bag icon in the header. It opens the Shop page."
          defaultChecked={initial.showShopShortcut}
        />
      </section>

      <div className="flex items-center gap-3">
        <Button type="submit" disabled={pending}>
          {pending ? "Saving…" : "Save availability"}
        </Button>
      </div>
    </form>
  );
}
