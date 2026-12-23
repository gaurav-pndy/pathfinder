import { Component } from "react";
import GooglePlacesAutocomplete from "react-google-places-autocomplete";
import { MapPin } from "@phosphor-icons/react";
import { cx } from "@/lib/ui";

/* Same Google Places autocomplete as the original site, styled for the dark theme.
   react-select takes its styles as objects, so these colours reference the Tailwind theme variables.
   `value` and `onChange` carry the place object the library returns (it has .label). */
const styles = (up, boxed) => ({
  control: (b, st) => ({
    ...b,
    cursor: "text",
    minHeight: boxed ? 48 : 32,
    height: boxed ? undefined : 32,
    border: 0,
    borderRadius: 12,
    background: boxed ? "var(--color-s1)" : "transparent",
    boxShadow: boxed
      ? st.isFocused
        ? "inset 0 0 0 2px var(--color-sun)"
        : "inset 0 0 0 1px var(--color-line)"
      : "none",
    paddingLeft: boxed ? 12 : 0,
  }),
  valueContainer: (b) => ({
    ...b,
    padding: boxed ? "0 2px 0 28px" : "0 2px 0 26px",
    height: boxed ? undefined : 32,
    flexWrap: "nowrap",
    overflow: "hidden",
  }),
  input: (b) => ({ ...b, color: "var(--color-text)", margin: 0, padding: 0 }),
  singleValue: (b) => ({ ...b, color: "var(--color-text)" }),
  placeholder: (b) => ({ ...b, color: "var(--color-muted)" }),
  indicatorsContainer: () => ({ display: "none" }),
  menu: (b) => ({
    ...b,
    background: "var(--color-s1)",
    border: "1px solid var(--color-line)",
    borderRadius: 14,
    overflow: "hidden",
    zIndex: 60,
    boxShadow: "0 24px 60px rgba(0,0,0,.5)",
    ...(up ? { bottom: "calc(100% + 10px)", top: "auto" } : { marginTop: 10 }),
  }),
  menuList: (b) => ({ ...b, padding: 6 }),
  option: (b, s) => ({
    ...b,
    borderRadius: 10,
    cursor: "pointer",
    color: "var(--color-text)",
    background: s.isFocused ? "var(--color-s2)" : "transparent",
    fontSize: 15,
  }),
  noOptionsMessage: (b) => ({ ...b, color: "var(--color-muted)" }),
  loadingMessage: (b) => ({ ...b, color: "var(--color-muted)" }),
});

class Guard extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(e) {
    console.error(e);
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

const icon = (boxed) =>
  cx(
    "pointer-events-none absolute top-1/2 z-[1] -translate-y-1/2 text-muted",
    boxed ? "left-4" : "left-0",
  );

const Missing = ({ boxed }) => (
  <div className="relative">
    <MapPin className={icon(boxed)} size={18} aria-hidden="true" />
    <input
      disabled
      placeholder="Place search needs a Places API key"
      aria-label="Destination"
      className={cx(
        "w-full text-sm text-muted placeholder:text-muted",
        boxed
          ? "min-h-12 rounded-xl bg-s1 pl-11 shadow-[inset_0_0_0_1px_var(--color-line)]"
          : "min-h-8 pl-[26px]",
      )}
    />
  </div>
);

export default function PlacePicker({
  value,
  onChange,
  up = false,
  boxed = false,
}) {
  const apiKey = import.meta.env.VITE_GOOGLE_PLACES_API_KEY;
  if (!apiKey) return <Missing boxed={boxed} />;
  return (
    <Guard fallback={<Missing boxed={boxed} />}>
      <div className="relative">
        <MapPin className={icon(boxed)} size={18} aria-hidden="true" />
        <GooglePlacesAutocomplete
          apiKey={apiKey}
          selectProps={{
            value,
            onChange,
            placeholder: "Search any city or country",
            "aria-label": "Destination",
            styles: styles(up, boxed),
            components: { DropdownIndicator: null, IndicatorSeparator: null },
            noOptionsMessage: ({ inputValue }) =>
              inputValue ? "No places found" : "Start typing a place",
          }}
        />
      </div>
    </Guard>
  );
}
