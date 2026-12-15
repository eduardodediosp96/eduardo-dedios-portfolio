import type { ReactNode } from 'react';

// @Styles
import { ToggleRoot } from './Toggle.styles';

type ToggleProps = {
  checked: boolean;
  onChange: (checked: boolean) => void;
  ariaLabel: string;
  label?: ReactNode;
};

const Toggle = ({ checked, onChange, ariaLabel, label }: ToggleProps) => (
  <ToggleRoot>
    <input
      type="checkbox"
      checked={checked}
      onChange={(event) => onChange(event.target.checked)}
      aria-label={ariaLabel}
    />
    <span className="track">
      <span className="knob" />
    </span>
    {label && <span className="label">{label}</span>}
  </ToggleRoot>
);

export default Toggle;
