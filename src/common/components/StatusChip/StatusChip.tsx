import type { ReactNode } from 'react';

// @Styles
import { Chip } from './StatusChip.styles';
import type { StatusTone } from './StatusChip.styles';

type StatusChipProps = {
  status: StatusTone;
  children: ReactNode;
  pulse?: boolean;
  className?: string;
};

const StatusChip = ({
  status,
  children,
  pulse = false,
  className,
}: StatusChipProps) => (
  <Chip status={status} pulse={pulse} className={className}>
    <span className="dot" aria-hidden="true" />
    {children}
  </Chip>
);

export default StatusChip;
