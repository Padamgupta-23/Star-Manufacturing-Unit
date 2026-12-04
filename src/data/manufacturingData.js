/**
 * Centralized Manufacturing Content & Route Definitions
 * -----------------------------------------------------
 * Stores all copy, technical specifications, workflow stages, and navigation
 * metadata for Star Manufacturing Unit India so every section and dedicated
 * page stays consistent and easy to maintain.
 */

export const ROUTES = {
  HOME: 'home',
  CAPABILITIES: 'capabilities',
  CAPABILITY_FABRICATION: 'capability/precision-fabrication',
  CAPABILITY_ASSEMBLY: 'capability/assembly-support',
  CAPABILITY_INSPECTION: 'capability/quality-inspection',
  CONTACT: 'contact',
  INQUIRY: 'inquiry',
};

export const HERO_METRICS = [
  { value: '±0.05 mm', label: 'Standard machining tolerance' },
  { value: '99.4%', label: 'On-time batch dispatch' },
  { value: '100%', label: 'Stage-wise QA documentation' },
  { value: '24 hrs', label: 'DFM & quote turnaround' },
];

export const CAPABILITIES_DATA = [
  {
    id: 'precision-fabrication',
    route: ROUTES.CAPABILITY_FABRICATION,
    icon: '/assets/capability_1.svg',
    title: 'Precision fabrication',
    shortTag: 'CNC & Sheet Metal',
    description:
      'Components shaped to specification across CNC turning, 3/4-axis milling, laser cutting, and CNC bending for repeatable industrial fit.',
    highlights: [
      'Tolerances down to ±0.05 mm on critical mating features',
      'Mild steel, SS 304/316, Aluminum 6061, and brass grades',
      'Prototype runs from 10 units to scheduled monthly batches',
    ],
    leadTime: '5–10 business days',
    deliverables: [
      'Dimensional inspection sheet per batch',
      'Material test certificate (MTC) traceability',
      'Surface finish options: powder coat, anodize, zinc plating',
    ],
  },
  {
    id: 'assembly-support',
    route: ROUTES.CAPABILITY_ASSEMBLY,
    icon: '/assets/capability_2.svg',
    title: 'Assembly support',
    shortTag: 'Sub-Assemblies & Kitting',
    description:
      'Repeatable production workflows combining mechanical fastening, torque-controlled sub-assemblies, and line-ready kitting for OEMs.',
    highlights: [
      'Standardized work instructions & poka-yoke fixture jigs',
      'Calibrated torque fastening and functional fitment checks',
      'Barcoded, line-ready kitting to reduce your floor handling',
    ],
    leadTime: '7–14 business days',
    deliverables: [
      'Torque & assembly verification log',
      'Serialized sub-assembly batch labels',
      'Protective returnable or export-grade packaging',
    ],
  },
  {
    id: 'quality-inspection',
    route: ROUTES.CAPABILITY_INSPECTION,
    icon: '/assets/capability_3.svg',
    title: 'Quality inspection',
    shortTag: 'Documented QA',
    description:
      'Documented checks at each stage—from incoming raw material verification to First Article Inspection (FAI) and final pre-dispatch sign-off.',
    highlights: [
      'Incoming material & hardness verification before machining',
      'In-process SPC checks at critical-to-quality (CTQ) dimensions',
      'Digital FAI reports and non-conformance traceability',
    ],
    leadTime: 'Integrated at every stage',
    deliverables: [
      'First Article Inspection Report (FAIR)',
      'Certificate of Conformance (CoC) with every lot',
      'Calibrated gauge & CMM measurement records',
    ],
  },
];

export const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Drawing & DFM Review',
    summary:
      'Share STEP, DXF, or PDF drawings. Our engineering desk reviews tolerances, material availability, and manufacturability within 24 hours.',
  },
  {
    step: '02',
    title: 'Precision Fabrication',
    summary:
      'Approved parts enter CNC machining, laser cutting, or forming cells with locked tooling parameters for batch-to-batch consistency.',
  },
  {
    step: '03',
    title: 'Sub-Assembly & Kitting',
    summary:
      'Components are deburred, surface-treated, and assembled using dedicated fixtures into ready-to-install mechanical kits.',
  },
  {
    step: '04',
    title: 'Documented QA & Dispatch',
    summary:
      'Every lot ships with dimensional inspection records, Certificates of Conformance, and protective industrial packaging.',
  },
];

export const SECTORS_SERVED = [
  'Industrial Automation & Robotics',
  'EV & Powertrain Enclosures',
  'Packaging & Process Machinery',
  'Electrical Switchgear & Panels',
  'Material Handling Systems',
  'Medical & Lab Equipment Frames',
];
