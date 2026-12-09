/**
 * FoundViaSelect: the optional "How did you find us?" select shared by the lead
 * forms. It sits last, right before the submit button, is never required and
 * never blocks a submit. A plain native <select>, so keyboard and screen-reader
 * behaviour is the browser's own. Each form passes its own input classes so the
 * field matches the fields above it. No hooks: the parent form owns the value.
 */

import React from 'react';
import { FOUND_VIA_LABEL, FOUND_VIA_OPTIONS } from '@/utils/foundVia';

export interface FoundViaSelectProps {
  /** Unique on the page; ties the label to the select. */
  id: string;
  value: string;
  onChange: (value: string) => void;
  /** The form's own input classes. */
  selectClassName: string;
  labelClassName?: string;
  /** Wrapper classes, for forms laid out on a grid. */
  className?: string;
  style?: React.CSSProperties;
  /** For compact forms whose fields use placeholders instead of visible labels:
   *  the label is kept for screen readers and the question is the empty option. */
  hideLabel?: boolean;
}

export default function FoundViaSelect({
  id, value, onChange, selectClassName, labelClassName = 'block text-sm font-medium text-slate-700 mb-1.5', className, style, hideLabel = false,
}: FoundViaSelectProps) {
  return (
    <div className={className}>
      <label htmlFor={id} className={hideLabel ? 'sr-only' : labelClassName}>{FOUND_VIA_LABEL}</label>
      <select
        id={id} name="foundVia" value={value} onChange={(e) => onChange(e.target.value)}
        className={selectClassName} style={style}
      >
        <option value="">{hideLabel ? FOUND_VIA_LABEL : 'Choose one'}</option>
        {FOUND_VIA_OPTIONS.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
    </div>
  );
}
