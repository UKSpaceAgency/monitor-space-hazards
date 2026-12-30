import { describe, expect, it } from 'vitest';

import type { TypeReentryEventReportOut, TypeReentryEventWithLevelsOut } from '@/__generated__/data-contracts';

import {
  applyReentryReportSnapshot,
  findReentryReportByNumber,
  reentryReportSnapshotPath,
} from './reentryReportSnapshot';

const event = {
  short_id: 'RE26-0001',
  norad_id: '12345',
  object_name: 'CURRENT NAME',
  decay_epoch: '2026-12-01T00:00:00Z',
  uncertainty_window: 30,
  time_window_start: '2026-12-01T00:00:00Z',
  time_window_end: '2026-12-01T01:00:00Z',
  overflight_time: ['2026-12-01T00:10:00Z'],
  executive_summary_comment: 'Edited after upload',
  closed_comment: 'Edited close-down',
  license_country: 'GB',
  reentry_report_number: 5,
  updated_at: '2026-12-02T00:00:00Z',
  tip_external_id: 'TIP-NOW',
  year: 2026,
  event_number: 1,
  executive_summary_comment_levels: {
    _default: 'Edited after upload',
    level_1: 'Level 1 edit',
    level_2: 'Level 2 edit',
  },
} as TypeReentryEventWithLevelsOut;

const report = {
  short_id: 'RE26-0001',
  norad_id: '12345',
  report_number: 2,
  report_time: '2026-11-20T12:00:00Z',
  decay_epoch: '2026-11-21T00:00:00Z',
  uncertainty_window: 45,
  time_window_start: '2026-11-21T00:00:00Z',
  time_window_end: '2026-11-21T02:00:00Z',
  overflight_time: ['2026-11-21T00:15:00Z'],
  atmospheric_probability: 0.1,
  survivability: 'Likely',
  alert_type: ['alert'],
  executive_summary_comment: 'Original upload comment',
  closed_comment: null,
  object_name: 'ORIGINAL NAME',
  licensing_country: 'US',
  tip_external_id: 'TIP-OLD',
} as TypeReentryEventReportOut;

describe('reentryReportSnapshot', () => {
  it('finds a report by number', () => {
    expect(findReentryReportByNumber([report], 2)).toBe(report);
    expect(findReentryReportByNumber([report], 9)).toBeUndefined();
  });

  it('builds the snapshot path', () => {
    expect(reentryReportSnapshotPath('RE26-0001', 2)).toBe('/re-entries/RE26-0001/alert/reports/2');
    expect(reentryReportSnapshotPath('RE26-0001', 2, { downloadPdf: true })).toBe('/re-entries/RE26-0001/alert/reports/2?download=pdf');
  });

  it('overlays uploaded report data and drops later event edits', () => {
    const snapshot = applyReentryReportSnapshot(event, report);

    expect(snapshot.object_name).toBe('ORIGINAL NAME');
    expect(snapshot.decay_epoch).toBe('2026-11-21T00:00:00Z');
    expect(snapshot.uncertainty_window).toBe(45);
    expect(snapshot.executive_summary_comment).toBe('Original upload comment');
    expect(snapshot.closed_comment).toBeNull();
    expect(snapshot.license_country).toBe('US');
    expect(snapshot.reentry_report_number).toBe(2);
    expect(snapshot.updated_at).toBe('2026-11-20T12:00:00Z');
    expect(snapshot.tip_external_id).toBe('TIP-OLD');
    expect(snapshot.executive_summary_comment_levels).toEqual({
      _default: 'Original upload comment',
      level_1: null,
      level_2: null,
    });
    expect(snapshot.short_id).toBe('RE26-0001');
    expect(snapshot.norad_id).toBe('12345');
  });
});
