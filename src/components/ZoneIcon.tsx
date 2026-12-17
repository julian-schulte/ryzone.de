import {
  AudioWaveform,
  Box,
  Code2,
  Cpu,
  Gamepad2,
  Layers,
  PenTool,
} from 'lucide-react';
import type { ZoneIconKey } from '../data/zones';

const ICON_MAP = {
  code: Code2,
  cpu: Cpu,
  box: Box,
  design: PenTool,
  audio: AudioWaveform,
  gaming: Gamepad2,
  layers: Layers,
} as const;

interface ZoneIconProps {
  name: ZoneIconKey;
  size?: number;
  className?: string;
}

export function ZoneIcon({ name, size = 20, className }: ZoneIconProps) {
  const Icon = ICON_MAP[name];
  return <Icon size={size} strokeWidth={1.75} className={className} aria-hidden="true" />;
}
