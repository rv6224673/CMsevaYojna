/* ============================================================================
   MP CM HELPLINE 181 — ROOT-CAUSE INTELLIGENCE & REPEAT-PREVENTION ENGINE
   Governance Guardrail: Diagnostic & Advisory ONLY. Never triggers automated
   adverse or disciplinary action against complainants or government officers.
   ============================================================================ */

const DISTRICTS = {
  Bhopal: {
    lat: 23.2599,
    lon: 77.4126,
    wards: ["Ward 12 - Kolar", "Ward 45 - Arera", "Ward 28 - Bairagarh", "Ward 62 - Govindpura"],
  },
  Indore: {
    lat: 22.7196,
    lon: 75.8577,
    wards: ["Ward 18 - Vijay Nagar", "Ward 31 - Palasia", "Ward 54 - Rau", "Ward 09 - Rajwada"],
  },
  Jabalpur: {
    lat: 23.1815,
    lon: 79.9864,
    wards: ["Ward 14 - Civil Lines", "Ward 22 - Adhartal", "Ward 39 - Garha", "Ward 07 - Wright Town"],
  },
  Gwalior: {
    lat: 26.2183,
    lon: 78.1828,
    wards: ["Ward 11 - Lashkar", "Ward 29 - Morar", "Ward 42 - Thatipur", "Ward 05 - City Centre"],
  },
  Ujjain: {
    lat: 23.1765,
    lon: 75.7885,
    wards: ["Ward 08 - Freeganj", "Ward 19 - Mahakal Area", "Ward 33 - Nanakheda", "Ward 41 - Rishi Nagar"],
  },
};

const TAXONOMY_KB = {
  "Water Supply Disruption": {
    department: "Public Health Engineering (PHE)",
    keywords: [
      "water",
