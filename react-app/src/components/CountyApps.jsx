import { useState } from "react";
import { COUNTY, HUB_COUNTY_URL } from "../config/county.js";
import { iconFor } from "../data/countyApps.js";

/**
 * Strip under the header: the other fleet apps for this county as buttons,
 * plus a link to the county in the Ohio Counties hub. The list comes from
 * useCountyApps (county-apps.json with a built-in fallback).
 *
 * On a phone a county with many apps would fill the whole first screen, so the
 * list is folded to its first six apps there with a "Show all N" button (the
 * fold and the button are phone-only, see index.css). The full list is always
 * in the menu too.
 */
const FOLD_OVER = 6;

export default function CountyApps({ apps }) {
  const [showAll, setShowAll] = useState(false);
  if (apps.length === 0) return null;
  const foldable = apps.length > FOLD_OVER;
  return (
    <nav className="county-apps" aria-label={`Other ${COUNTY.name} County apps`}>
      <span className="county-apps-label">{COUNTY.name} County apps</span>
      <div id="county-apps-list" className={foldable && !showAll ? "county-apps-list folded" : "county-apps-list"}>
        {apps.map((a) => (
          <a key={a.href} className="app-btn" href={a.href} target="_blank" rel="noopener noreferrer" title={`Open ${a.label} (new tab)`}>
            <span className="app-icon" aria-hidden="true">{iconFor(a.kind)}</span> {a.label}
          </a>
        ))}
        <a className="app-btn app-btn-hub" href={HUB_COUNTY_URL} target="_blank" rel="noopener noreferrer" title="This county in the Ohio Counties hub (new tab)">
          All Ohio counties →
        </a>
      </div>
      {foldable && (
        <button type="button" className="county-apps-more" aria-expanded={showAll} aria-controls="county-apps-list" onClick={() => setShowAll((v) => !v)}>
          {showAll ? "Show fewer ▴" : `Show all ${apps.length} ▾`}
        </button>
      )}
    </nav>
  );
}
