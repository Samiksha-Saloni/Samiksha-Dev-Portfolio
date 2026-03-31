'use client';

import {
  Code2,
  Server,
  Database,
  Globe,
  Cpu,
  Brain,
  Boxes,
  Network,
  MapPin,
  Braces,
  FileCode,
  type LucideIcon
} from 'lucide-react';

const TECH_ICON_MAP: Record<string, LucideIcon> = {
  typescript: Braces,
  'next.js': Boxes,
  nextjs: Boxes,
  react: Globe,
  'node.js': Server,
  nodejs: Server,
  express: Server,
  postgresql: Database,
  postgres: Database,
  mysql: Database,
  python: Code2,
  java: Code2,
  'c++': Code2,
  cpp: Code2,
  'socket.io': Network,
  socketio: Network,
  'google maps api': MapPin,
  javascript: FileCode,
  js: FileCode,
  jdbc: Database,
  '3nf': Database,
  'sql indexing': Database,
  'rest apis': Server,
  'rest api': Server,
  'basic ml model': Brain,
  'role-based access control': Boxes,
  dsa: Cpu,
  'real-time systems': Network,
  ml: Brain
};

export function getTechIcon(tech: string): LucideIcon | null {
  const key = tech.toLowerCase().trim();
  if (TECH_ICON_MAP[key]) return TECH_ICON_MAP[key];
  if (key.includes('react')) return Globe;
  if (key.includes('node')) return Server;
  if (key.includes('next')) return Boxes;
  if (key.includes('typescript')) return Braces;
  if (key.includes('python')) return Code2;
  if (key.includes('java') && !key.includes('javascript')) return Code2;
  if (key.includes('mysql')) return Database;
  if (key.includes('postgres')) return Database;
  if (key.includes('express')) return Server;
  if (key.includes('socket')) return Network;
  if (key.includes('sql') || key.includes('dbms') || key.includes('3nf') || key.includes('jdbc'))
    return Database;
  if (key.includes('google maps')) return MapPin;
  if (key.includes('rest')) return Server;
  if (key.includes('ml') || key.includes('model')) return Brain;
  if (key.includes('algorithm') || key.includes('data structure')) return Cpu;
  return null;
}
