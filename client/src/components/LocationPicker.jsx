import { STATES, citiesOf } from "../data/indiaStates.js";

// state, city: string ; onChange: ({ state, city }) => void
export default function LocationPicker({ state = "", city = "", onChange }) {
  const cities = citiesOf(state);

  return (
    <div className="grid grid-cols-2 gap-3">
      <div>
        <label className="label">State</label>
        <select className="input" value={state} onChange={(e) => onChange({ state: e.target.value, city: "" })}>
          <option value="">Select state</option>
          {STATES.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>
      <div>
        <label className="label">City</label>
        <select className="input" value={city} disabled={!state} onChange={(e) => onChange({ state, city: e.target.value })}>
          <option value="">{state ? "Select city" : "Pehle state chuno"}</option>
          {cities.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>
    </div>
  );
}
