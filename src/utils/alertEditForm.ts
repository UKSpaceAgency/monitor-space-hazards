import type {
  TypeFragmentationEvent,
  TypeFragmentationEventPatch,
  TypeLevelledComment,
  TypeLevelledCommentOut,
  TypeUniqueEventOut,
  TypeUniqueEventUpdateTextFieldsIn,
} from '@/__generated__/data-contracts';

export type ConjunctionAlertEditEvent = TypeUniqueEventOut & {
  executive_summary_comment_levels?: TypeLevelledCommentOut | null;
};

export type FragmentationAlertEditEvent = TypeFragmentationEvent & {
  executive_summary_comment_levels?: TypeLevelledCommentOut | null;
};

export type LevelledExecutiveSummaryFormValues = {
  executive_summary_comment?: string;
  executive_summary_comment_level_1?: string;
  executive_summary_comment_level_2?: string;
};

export type ConjunctionAlertEditFormValues = LevelledExecutiveSummaryFormValues & {
  closed_comment?: string;
  manoeuvre_comment?: string;
  immediate_impact_comment?: string;
  short_term_impact_comment?: string;
  long_term_impact_comment?: string;
  uk_response_comment?: string;
  press_attention_comment?: string;
};

export type FragmentationAlertEditFormValues = LevelledExecutiveSummaryFormValues & {
  closed_comment?: string;
  spaceflight_risk_comment?: string;
  orbital_analyst_comment?: string;
  uk_response_comment?: string;
  press_attention_comment?: string;
};

export type ConjunctionAlertEditPatch = Omit<TypeUniqueEventUpdateTextFieldsIn, 'executive_summary_comment'> & {
  executive_summary_comment?: string | null | TypeLevelledComment;
};

export type FragmentationAlertEditPatch = Omit<TypeFragmentationEventPatch, 'executive_summary_comment'> & {
  executive_summary_comment?: string | null | TypeLevelledComment;
};

const emptyToNull = (value?: string | null): string | null => {
  if (value == null || value.trim() === '') {
    return null;
  }
  return value;
};

/**
 * Build executive_summary_comment for PATCH.
 *
 * - Shared text only → plain string (or null)
 * - Level overrides when provided → `{ _default?, level_1?, level_2? }`
 * - Empty level fields are omitted so existing overrides are left alone
 */
export const toExecutiveSummaryComment = (
  data: LevelledExecutiveSummaryFormValues,
): string | null | TypeLevelledComment => {
  const defaultText = emptyToNull(data.executive_summary_comment);
  const level1 = emptyToNull(data.executive_summary_comment_level_1);
  const level2 = emptyToNull(data.executive_summary_comment_level_2);

  if (level1 == null && level2 == null) {
    return defaultText;
  }

  const comment: TypeLevelledComment = {};
  if (defaultText != null) {
    comment._default = defaultText;
  }
  if (level1 != null) {
    comment.level_1 = level1;
  }
  if (level2 != null) {
    comment.level_2 = level2;
  }
  return comment;
};

export const getCommentString = (
  value?: unknown,
): string | null | undefined => {
  if (value == null) {
    return value as null | undefined;
  }
  if (typeof value === 'string') {
    return value;
  }
  if (typeof value === 'object' && value !== null && '_default' in value) {
    const defaultValue = (value as TypeLevelledComment)._default;
    return defaultValue ?? null;
  }
  return null;
};

export const getExecutiveSummaryForDisplay = ({
  comment,
  levels,
  showAllLevels,
}: {
  comment?: string | null | TypeLevelledComment;
  levels?: TypeLevelledCommentOut | null;
  showAllLevels: boolean;
}): string | null => {
  const displayText = (value: unknown): string | null => {
    const text = getCommentString(value);
    return text && text.trim() ? text : null;
  };

  const defaultText = displayText(levels) ?? (levels ? null : displayText(comment));
  const levelTexts = [levels?.level_1, levels?.level_2]
    .map(displayText)
    .filter((text): text is string => Boolean(text));

  if (showAllLevels) {
    const texts = [defaultText, ...levelTexts].filter((text): text is string => Boolean(text));
    return texts.length > 0 ? texts.join('\n\n') : displayText(comment);
  }

  // Non-editors only receive the levels they hold from the API; any visible level text
  // replaces the default, otherwise the default (or resolved comment) is shown.
  if (levelTexts.length > 0) {
    return levelTexts.join('\n\n');
  }

  return defaultText ?? displayText(comment);
};

export const getCommentLevel = (
  value: unknown,
  level: 'level_1' | 'level_2',
): string => {
  if (value == null || typeof value === 'string') {
    return '';
  }
  if (typeof value === 'object' && value !== null && level in value) {
    const levelValue = (value as TypeLevelledComment | TypeLevelledCommentOut)[level];
    return typeof levelValue === 'string' ? levelValue : '';
  }
  return '';
};

export const mapConjunctionEditFormToPatch = (
  data: ConjunctionAlertEditFormValues | Record<string, string>,
): ConjunctionAlertEditPatch => {
  const formData = data as ConjunctionAlertEditFormValues;

  return {
    closed_comment: emptyToNull(formData.closed_comment),
    executive_summary_comment: toExecutiveSummaryComment(formData),
    manoeuvre_comment: emptyToNull(formData.manoeuvre_comment),
    immediate_impact_comment: emptyToNull(formData.immediate_impact_comment),
    short_term_impact_comment: emptyToNull(formData.short_term_impact_comment),
    long_term_impact_comment: emptyToNull(formData.long_term_impact_comment),
    uk_response_comment: emptyToNull(formData.uk_response_comment),
    press_attention_comment: emptyToNull(formData.press_attention_comment),
  };
};

export const mapFragmentationEditFormToPatch = (
  data: FragmentationAlertEditFormValues | Record<string, string>,
): FragmentationAlertEditPatch => {
  const formData = data as FragmentationAlertEditFormValues;

  return {
    closed_comment: emptyToNull(formData.closed_comment),
    executive_summary_comment: toExecutiveSummaryComment(formData),
    spaceflight_risk_comment: emptyToNull(formData.spaceflight_risk_comment),
    orbital_analyst_comment: emptyToNull(formData.orbital_analyst_comment),
    uk_response_comment: emptyToNull(formData.uk_response_comment),
    press_attention_comment: emptyToNull(formData.press_attention_comment),
  };
};
