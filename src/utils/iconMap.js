import {
  Atom,
  Braces,
  Wind,
  Zap,
  FileCode,
  Palette,
  FileCode2,
  Rocket,
  Network,
  KeyRound,
  Database,
  Table,
  CloudCog,
  GitBranch,
  Code2,
  Server,
  Triangle,
} from 'lucide-react'
import { GithubIcon as Github } from '../components/icons/BrandIcons'

/** Mapa explícito de íconos usados en la data (evita importar todo lucide-react). */
export const iconMap = {
  Atom,
  Braces,
  Wind,
  Zap,
  FileCode,
  Palette,
  FileCode2,
  Rocket,
  Network,
  KeyRound,
  Database,
  Table,
  CloudCog,
  GitBranch,
  Github,
  Code2,
  Server,
  Triangle,
}

export function getIcon(name) {
  return iconMap[name] ?? Code2
}
