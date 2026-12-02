import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import core from "../js/core.js";
import ambulance from "../js/ambulance.js";

test("buildGoogleMapsDirectionsUrl generates valid live Google Maps driving route with waypoint", () => {
  const url = ambulance.buildGoogleMapsDirectionsUrl(
    "Kolar Road, Bhopal",
    "AIIMS Bhopal, Saket Nagar, Bhopal",
    "Misrod, Bhopal, MP"
  );
  assert.match(url, /^https:\/\/www\.google\.com\/maps\/dir\/\?/);
  assert.match(url, /travelmode=driving/);
  assert.match(url, /waypoints=Misrod/);
});

test("evaluateAmbulanceRoutes ranks clearest Green-Corridor #1 and connects to Google Maps", () => {
  const dataset = core.analyzeGrievanceDataset(core.generateMPDataset(240)).enriched;
  const plan = ambulance.evaluateAmbulanceRoutes({
    city: "Bhopal",
    origin: "Kolar Road, Bhopal",
    destination: "AIIMS Bhopal, Saket Nagar, Bhopal",
    priority: "CRITICAL_ICU",
    avoidHazards: true,
    grievanceList: dataset,
    hour24: 18
  });

  assert.equal(plan.routes.length, 3);
  assert.equal(plan.routes[0].isRecommended, true);
  assert.ok(plan.routes[0].clearRoadScore >= plan.routes[1].clearRoadScore);
  assert.match(plan.bestRoute.googleMapsUrl, /^https:\/\/www\.google\.com\/maps\/dir\/\?/);
  assert.match(plan.embedUrl, /^https:\/\/maps\.google\.com\/maps\?/);
});

test("generateGreenCorridorBrief enforces advisory-only zero-PII note and includes driver link", () => {
  const plan = ambulance.evaluateAmbulanceRoutes({ city: "Indore", origin: "Vijay Nagar, Indore", destination: "MY Hospital, Indore" });
  const brief = ambulance.generateGreenCorridorBrief(plan);
  assert.match(brief, /GREEN-CORRIDOR DISPATCH BRIEF/);
  assert.match(brief, /https:\/\/www\.google\.com\/maps\/dir\/\?/);
  assert.match(brief, /Zero citizen PII stored/i);
});

test("js/ambulance.js has zero innerHTML, eval, or hardcoded API keys", () => {
  const src = fs.readFileSync(path.join(process.cwd(), "js/ambulance.js"), "utf8");
  assert.doesNotMatch(src, /\.innerHTML\s*=/);
  assert.doesNotMatch(src, /\beval\s*\(/);
  assert.doesNotMatch(src, /AIza[0-9A-Za-z\-_]{25,}/);
});
