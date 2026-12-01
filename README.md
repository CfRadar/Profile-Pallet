# Profile Palette - Frontend

Dark-themed, mobile-compatible React + TypeScript application presenting the ranked LinkedIn profile evaluation results of **Profile Palette**.

## Installed Animate UI Components (via shadcn registry)

- `@animate-ui/backgrounds-stars` → `src/components/animate-ui/backgrounds/stars.tsx` (`StarsBackground`, `StarLayer`)
- `@animate-ui/primitives-texts-counting-number` → `src/components/animate-ui/primitives/texts/counting-number.tsx` (`CountingNumber`)
- `@animate-ui/primitives-texts-typing` → `src/components/animate-ui/primitives/texts/typing.tsx` (`TypingText`, `TypingTextCursor`)

Registry installation command:
```bash
npx shadcn@latest add @animate-ui/backgrounds-stars @animate-ui/primitives-texts-counting-number @animate-ui/primitives-texts-typing -y -o
```

## Development

```bash
npm install
npm run dev
npm run build
```
