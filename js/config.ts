import type { Section } from './lib/resume'

export const SectionCommands: { name: string, helpText: string, sections: Section[] }[] = [
  { name: 'whoami', helpText: 'Profile, education & skills',
    sections: ['basics', 'education', 'languages', 'skills', 'interests', 'references'] },
  { name: 'experience', helpText: 'Work & volunteering', sections: ['work', 'volunteer'] },
  { name: 'achievements', helpText: 'Awards, certificates, publications & projects',
    sections: ['awards', 'certificates', 'publications', 'projects'] }
]

export const customCommands: Record<string, () => string> = {
  example: () => 'This is an example command.'
}
