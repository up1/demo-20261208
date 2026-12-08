---
name: react-component-design
description: Design and build modular, accessible ReactJS components following composition and single-responsibility principles. Use when creating new UI components, refactoring large components, or structuring React component hierarchies.
---

# React Component Design Skill

## Workflow
1. **Analyze Requirements:** Identify the component's single responsibility, required props, and whether it needs local state or should remain purely presentational.
2. **Favor Composition:** Use `children` and compound component patterns instead of adding excessive boolean flags or deep prop drilling.
3. **Separate Logic:** Extract complex state, API calls, and side effects into custom `use...` hooks.
4. **Define Contracts:** Write explicit TypeScript interfaces (or clear default props) before writing the JSX.

## Rules & Constraints
- **Do not** fetch data directly inside presentational UI components.
- **Do not** pass more than 3 levels of props; use React Context or composition instead.
- Keep components under 150 lines; split sub-elements into dedicated files when they grow larger.

## Output Format
Provide:
1. The TypeScript prop interface.
2. Any extracted custom hook (if state/logic is required).
3. The clean, modular React component code.
4. Any necessary styling or CSS modules, if applicable.