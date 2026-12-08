---
name: web-react-dev
description: Web development with React and tailwind css
---

## Input
- User interface mock up in html file
- User requirements or specifications

## Workflow
1. Analyze the user interface mock up and requirements.
   - use [Modern Web Guidance](https://developer.chrome.com/docs/modern-web-guidance) to ensure best practices in web development
2. Break down the UI into React components and identify their state and props requirements.
   - use `react-component-design` skill's composition and single-responsibility principles to structure your components effectively
3. Implement state management using React hooks.
4. Implement the React components with the identified state and props.
5. Style components with Tailwind CSS.
6. Test and refine the components to match the mock up and requirements.
7. Compare mockup user interface with the implemented components to ensure consistency.
   - if fails, iterate and refine the components until they match the mockup.

## Tech stack
- React
- Tailwind CSS v4.3.5 
   - https://tailwindcss.com/docs/installation/using-vite
- Use react hook for state and side effects management
- Call external api with axios

## Project structure with feature-based organization
```
slip_web/
├─ src/
│  ├─ features/
│  │  ├─ feature1/
│  │  │  ├─ index.ts
│  │  │  ├─ feature1Component.tsx
│  │  │  ├─ feature1Hook.ts
│  │  ├─ feature2/
│  │  │  ├─ index.ts
│  │  │  ├─ feature2Component.tsx
│  │  │  ├─ feature2Hook.ts
│  ├─ components/
│  ├─ hooks/
│  ├─ utils/
├─ public/
├─ package.json
├─ tsconfig.json
```

## Best practices
- Prefer split or create a new file instead of edit in existing file
- Prefer readable code and maintainable structure instead of write comments in code