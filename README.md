# terminal-resume

Build a static, terminal-style personal site from [JSON Resume](https://jsonresume.org/). Visitors can type a command, tap a shortcut, or print the full résumé. The browser runs plain JavaScript with no framework, server API, or third-party fonts.

![Desktop preview with sample data](preview.png)

## Run locally

Use Node.js 22.22.2+ on the 22.x line, 24.15+ on the 24.x line, or 26+.

1. Run `npm ci`.
2. Replace [js/resume.json](js/resume.json) with your résumé. Start with just `{"basics":{"name":"Ada","label":"Programmer"}}` if you like.
3. Run `npm run dev` and open the local URL it prints.

**Everything in the JSON can become public**, including fields the interface skips. Remove private details before building. The template displays city, region and country, and omits street address, postal code, image and metadata. Dates accept year, year-month or ISO calendar date. Blank end dates display as “present” when there is a start date.

## Explore

| Command | Output |
| --- | --- |
| `whoami` | Contact details, education, languages, skills, interests and references |
| `experience` | Work and volunteer roles |
| `achievements` | Awards, certificates, publications and projects |
| `resume` | All populated sections |
| `help` | Commands and individual section names, such as `work` or `skills` |
| `print` | Full résumé in the browser print dialog, including Save as PDF where supported |
| `clear` | Clear the transcript |

Use Tab to complete a partial command, ↑ and ↓ for history, Escape to discard input, or Ctrl+L to clear output. History lasts until reload. Commands only navigate the résumé and run local handlers.

## Customize

- Edit [js/config.ts](js/config.ts) to change command groups and descriptions. Add a lowercase key and a function returning plain text to `customCommands`. Use a name distinct from built-ins and section names.
- Change colors and layout in [css/custom.css](css/custom.css) or replace [landscape.svg](landscape.svg).
- Edit [js/lib/resume.ts](js/lib/resume.ts) for field rendering and section order. Missing or empty entries are skipped. Date labels that cannot be parsed are shown as supplied.

### Migrating an older fork

Keep your résumé JSON. The terminal now uses native HTML controls, so jQuery Terminal plug-ins, formatting codes and `this.echo` handlers need porting. Replace old `new SectionCommand(...)` entries with the objects in the current config. Use CSS instead of fixed column widths and `FontStyle`.

## Verify and deploy

- `npm test` runs Vitest. `npm run coverage` produces a coverage report.
- `npm run build` runs strict TypeScript checks and builds `dist/`. Use `npm run preview` to inspect the build locally.
- `npm run zip` builds from scratch and creates `website.zip`. Upload the contents of the archive or `dist/` to a static host. Relative asset URLs support subdirectories. Rebuild after editing the JSON.

[MIT license](license.txt)
