import express from 'express';
import { clearDemoDataset, db, loadDemoDataset } from '../db.js';
import { authenticateToken, authorizeRoles } from '../middleware/auth.js';

const router = express.Router();

function buildSummary(includeDemo = true) {
  const demoFilter = includeDemo ? '' : ' WHERE is_demo = 0';

  const surveys = db.prepare(`SELECT * FROM surveys${demoFilter}`).all();
  const lights = db.prepare(`SELECT * FROM street_lights${demoFilter}`).all();
  const complaints = db.prepare(`SELECT * FROM complaints${demoFilter}`).all();
  const locations = db.prepare(`SELECT * FROM locations${demoFilter}`).all();

  const workingLights = lights.filter((l) => l.working_status === 'Working').length;
  const nonWorkingLights = lights.filter((l) => l.working_status !== 'Working').length;
  const openComplaints = complaints.filter((c) => c.status !== 'Resolved').length;
  const locationsRequiringLighting = locations.filter(
    (loc) => loc.condition === 'Poorly Illuminated' || loc.condition === 'Proposed Solar' || loc.condition === 'Non-Working'
  ).length;

  const hasDemoData =
    db.prepare('SELECT COUNT(*) AS c FROM surveys WHERE is_demo = 1').get().c > 0 ||
    db.prepare('SELECT COUNT(*) AS c FROM street_lights WHERE is_demo = 1').get().c > 0 ||
    db.prepare('SELECT COUNT(*) AS c FROM complaints WHERE is_demo = 1').get().c > 0 ||
    db.prepare('SELECT COUNT(*) AS c FROM activities WHERE is_demo = 1').get().c > 0;

  return {
    hasDemoData,
    totals: {
      surveyResponses: surveys.length,
      streetLights: lights.length,
      workingStreetLights: workingLights,
      nonWorkingStreetLights: nonWorkingLights,
      locationsRequiringLighting,
      reportedMaintenanceIssues: openComplaints,
      totalComplaints: complaints.length,
      resolvedComplaints: complaints.filter((c) => c.status === 'Resolved').length,
      totalLocations: locations.length,
    },
    charts: {
      workingVsNonWorking: [
        { name: 'Working', value: workingLights },
        { name: 'Non-Working', value: nonWorkingLights },
      ],
      lightConditions: ['Working', 'Damaged', 'Under Maintenance', 'Proposed'].map((name) => ({
        name,
        value: lights.filter((l) => l.working_status === name).length,
      })),
      communitySatisfaction: ['Yes', 'No', 'Unsure'].map((name) => ({
        name,
        value: surveys.filter((s) => s.satisfied === name).length,
      })),
      nightSafetyFeedback: ['Very Safe', 'Safe', 'Neutral', 'Unsafe', 'Very Unsafe'].map((name) => ({
        name,
        value: surveys.filter((s) => s.night_safety.toLowerCase() === name.toLowerCase()).length,
      })),
      solarAwareness: ['Yes', 'No', 'Unsure'].map((name) => ({
        name,
        value: surveys.filter((s) => s.solar_aware === name).length,
      })),
      solarSupport: ['Strongly Support', 'Support', 'Neutral', 'Oppose'].map((name) => ({
        name,
        value: surveys.filter((s) => s.solar_support.toLowerCase() === name.toLowerCase()).length,
      })),
    },
  };
}

router.get('/summary', authenticateToken, authorizeRoles('Admin', 'Student'), (req, res) => {
  const includeDemo = req.query.includeDemo !== 'false';
  return res.json(buildSummary(includeDemo));
});

router.post('/demo/load', authenticateToken, authorizeRoles('Admin'), (_req, res) => {
  loadDemoDataset();
  return res.json({ loaded: true, summary: buildSummary(true) });
});

router.delete('/demo/clear', authenticateToken, authorizeRoles('Admin'), (_req, res) => {
  clearDemoDataset();
  return res.json({ cleared: true, summary: buildSummary(true) });
});

export default router;
