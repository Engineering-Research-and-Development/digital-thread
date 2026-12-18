import type { ImageMetadata } from 'astro'
import compstlarLogo from '../assets/projects/compstlar.png'

/**
 * Projects shown in the "Where it is used" section of the landing page.
 * Keep each entry to public information only: name, logo, website and a
 * one-line, non-confidential description approved by the project.
 */
export interface Project {
  name: string
  logo: ImageMetadata
  url: string
  description: string
}

export const projects: Project[] = [
  {
    name: 'CompSTLar',
    logo: compstlarLogo,
    url: 'https://compstlar.eu/',
    description: 'European research project in which Digital Thread is developed and validated.',
  },
]
