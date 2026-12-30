import type { TypeReentryEventReportOut, TypeReentryEventWithLevelsOut } from '@/__generated__/data-contracts';

const findReentryReportByNumber = (
  reports: TypeReentryEventReportOut[],
  reportNumber: number,
): TypeReentryEventReportOut | undefined =>
  reports.find(report => report.report_number === reportNumber);

/**
 * Overlay a stored report onto the current event so the alert page can render
 * the report as it was uploaded. Later “edit this report” comments live on the
 * event and must not appear on a historical snapshot.
 */
const applyReentryReportSnapshot = (
  event: TypeReentryEventWithLevelsOut,
  report: TypeReentryEventReportOut,
): TypeReentryEventWithLevelsOut => ({
  ...event,
  decay_epoch: report.decay_epoch,
  uncertainty_window: report.uncertainty_window,
  time_window_start: report.time_window_start,
  time_window_end: report.time_window_end,
  overflight_time: report.overflight_time,
  atmospheric_probability: report.atmospheric_probability,
  atmospheric_risk: report.atmospheric_risk,
  fragments_probability: report.fragments_probability,
  fragments_risk: report.fragments_risk,
  fragments_number: report.fragments_number,
  human_casualty_probability: report.human_casualty_probability,
  human_casualty_risk: report.human_casualty_risk,
  highest_probability: report.highest_probability,
  highest_impact: report.highest_impact,
  survivability: report.survivability,
  survivability_comment: report.survivability_comment,
  executive_summary_comment: report.executive_summary_comment,
  immediate_response_comment: report.immediate_response_comment,
  uk_response_comment: report.uk_response_comment,
  damages_liability_comment: report.damages_liability_comment,
  press_attention_comment: report.press_attention_comment,
  closed_comment: report.closed_comment,
  object_name: report.object_name ?? event.object_name,
  object_type: report.object_type ?? event.object_type,
  estimated_mass: report.estimated_mass ?? event.estimated_mass,
  license_country: report.licensing_country ?? event.license_country,
  international_designator: report.international_designator ?? event.international_designator,
  object_height: report.object_height ?? event.object_height,
  object_width: report.object_width ?? event.object_width,
  object_span: report.object_span ?? event.object_span,
  launching_year: report.launching_year ?? event.launching_year,
  apogee: report.apogee ?? event.apogee,
  perigee: report.perigee ?? event.perigee,
  inclination: report.inclination ?? event.inclination,
  reentry_report_number: report.report_number,
  updated_at: report.report_time ?? report.updated_at ?? event.updated_at,
  tip_external_id: report.tip_external_id ?? event.tip_external_id,
  executive_summary_comment_levels: {
    _default: report.executive_summary_comment ?? null,
    level_1: null,
    level_2: null,
  },
  closed_comment_levels: {
    _default: report.closed_comment ?? null,
    level_1: null,
    level_2: null,
  },
  damages_liability_comment_levels: {
    _default: report.damages_liability_comment ?? null,
    level_1: null,
    level_2: null,
  },
  press_attention_comment_levels: {
    _default: report.press_attention_comment ?? null,
    level_1: null,
    level_2: null,
  },
  uk_response_comment_levels: {
    _default: report.uk_response_comment ?? null,
    level_1: null,
    level_2: null,
  },
  immediate_response_comment_levels: {
    _default: report.immediate_response_comment ?? null,
    level_1: null,
    level_2: null,
  },
  survivability_comment_levels: {
    _default: report.survivability_comment ?? null,
    level_1: null,
    level_2: null,
  },
});

const reentryReportSnapshotPath = (
  shortId: string,
  reportNumber: number,
  options?: { downloadPdf?: boolean },
) => {
  const path = `/re-entries/${shortId}/alert/reports/${reportNumber}`;
  return options?.downloadPdf ? `${path}?download=pdf` : path;
};

export {
  applyReentryReportSnapshot,
  findReentryReportByNumber,
  reentryReportSnapshotPath,
};
