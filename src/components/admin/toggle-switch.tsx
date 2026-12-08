/**
 * A checkbox styled as a switch.
 *
 * It is a real checkbox, so it submits with the form and works with the
 * keyboard without extra JavaScript. The input stays visually hidden and the
 * visible track carries the focus outline.
 */
export function ToggleSwitch({
  id,
  name,
  label,
  defaultChecked,
  help,
  showLabel = true,
}: {
  id: string;
  name: string;
  label: string;
  defaultChecked?: boolean;
  help?: string;
  showLabel?: boolean;
}) {
  return (
    <label
      htmlFor={id}
      className="flex cursor-pointer items-start gap-3"
    >
      <span className="relative mt-0.5 inline-flex h-6 w-11 shrink-0 items-center">
        <input
          id={id}
          name={name}
          type="checkbox"
          role="switch"
          aria-label={showLabel ? undefined : label}
          defaultChecked={defaultChecked}
          className="peer sr-only"
        />
        <span
          aria-hidden="true"
          className="relative block h-6 w-11 rounded-full border border-border-strong bg-surface-sunken transition-colors after:absolute after:top-0.5 after:left-0.5 after:size-5 after:rounded-full after:bg-text after:transition-transform peer-checked:bg-accent peer-checked:after:translate-x-5 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-primary"
        />
      </span>

      {showLabel ? (
        <span className="min-w-0">
          <span className="block font-label text-sm font-medium text-text">
            {label}
          </span>
          {help ? (
            <span className="mt-0.5 block text-xs text-muted-foreground">
              {help}
            </span>
          ) : null}
        </span>
      ) : (
        <span className="sr-only">{label}</span>
      )}
    </label>
  );
}
