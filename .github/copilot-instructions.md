# copilot-instructions.md

## Project Profile
- **Tech Stack**: React 19, TypeScript, Vite, Tailwind CSS
- **Package Manager**: npm

## Code Style & Architecture
- **Component Pattern**: Use functional components with explicit TypeScript props types.
- **File Structure**: Group components by feature inside `src/features/` rather than generic global folders.
- **Hooks**: Isolate API interactions and side-effects into custom hooks inside `src/hooks/`.
- **Styling**: Use utility-first Tailwind classes. Avoid inline style objects unless calculating dynamic values.
- **Modularity**: Any component, hook, utility, or type definition that is shared or has clear potential for reuse must be strictly extracted into its own dedicated file.

## Development & Build Commands
- **Install Dependencies**: `npm install`
- **Start Local Server**: `npm run dev`
- **Production Build**: `npm run build`
- **Lint Check**: `npm run lint`
- **Format Code**: `npm run format`

## Testing Guidelines
- **Framework**: Vitest and React Testing Library
- **Run All Tests**: `npm test`
- **Single Test File**: `npm test -- -t "<test-name>"`
- **Constraint**: Code must achieve 100% type safety checking (`npx tsc`) before making a pull request.

## Critical Rules (Dos & Don'ts)
- **Do**: Always use structural semantic HTML tags (`<main>`, `<section>`, `<article>`) instead of nested generic `<div>` wrappers.
- **Do**: Enforce strict error handling boundary layouts across nested route views.
- **Do**: Extract any reusable UI element, helper function, or custom logic into its own independent file immediately. Do not co-locate multi-purpose code in a single file.
- **Don't**: Never use `any` types. Utilize `unknown` if types are truly dynamic.
- **Don't**: Do not write monolithic components over 150 lines long. Break sub-layouts into smaller local files.
