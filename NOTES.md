# NOTES.md

## What did you prioritize? What part are you most proud of?

### Priorities:
1. **FSD (Feature-Sliced Design) Architecture** - Built a clean, scalable structure with proper layer separation (app → pages → widgets → features → shared)
2. **Design Fidelity** - Closely reproduced Figma designs using provided CSS variables from theme.css
3. **File Mapping Logic** - Implemented smart identifier extraction algorithm from filenames supporting various formats
4. **Reusable Components** - Created a shared UI component library (Button, Input, Select, FileUpload, Card, Badge)

### Most Proud Of:
- **MappedControl Component** - Elegant solution for toggling between view/edit modes for mapping
- **useFileMatching Hook** - Clean, testable file mapping logic supporting all three states (matched, no-match, multiple-matches)
- **Architecture Separation** - bulk-upload and mapping-review as separate features composed in a widget

## What did you intentionally leave out?

1. **Actual File Upload** - Only using filenames, not storing actual files (as per requirements)
2. **Animations and Transitions** - Focused on functionality and correctness
3. **Edge Case Handling** - e.g., uploading thousands of files, though the structure supports it
4. **Tests** - Within time constraints, focused on core functionality
5. **Full Accessibility** - aria-labels, roles beyond basics

## What would you improve with more time?

1. **List Virtualization** - To handle hundreds/thousands of files without performance issues
2. **Drag & Drop Reordering** - Ability to reorder files in the list
3. **Batch Operations** - Select multiple files for simultaneous mapping
4. **Search and Filtering** - In the student dropdown list
5. **State Persistence** - localStorage for incomplete uploads
6. **Smarter Mapping** - Fuzzy matching, typo handling, transliteration support
7. **Progress Indicator** - For actual file upload process
8. **Undo/Redo** - For mapping changes

## What questions did you have, how did you resolve them, and why did you make the decisions that you did?

### Q1: How to organize architecture for a single screen/flow?
**Resolution**: Used FSD with full layer separation even for one screen. This demonstrates understanding of scalable architecture and readiness for project growth.

### Q2: Should bulk upload and mapping be one feature or separate?
**Resolution**: Split into two separate features (bulk-upload and mapping-review) composed in a widget. This provides:
- Independence and reusability
- Clear separation of concerns
- Easy testing

### Q3: How to handle "no match" and "multiple matches" states?
**Resolution**: Always show Select dropdown for manual selection. For matched state, show selected student with edit button. This gives users full control.

### Q4: Where to store mock student data?
**Resolution**: In shared/data as export from students.ts. This allows easy replacement with real API in the future.

### Q5: How to structure CSS?
**Resolution**: 
- Used CSS modules with BEM notation for components
- All colors and typography from theme.css via CSS variables
- No magic numbers - all sizes from design system

### Q6: Should all computations be memoized?
**Resolution**: Only memoized expensive operations (array to Map transformations, options generation). Left simple O(1) operations unmemoized for code readability.

## Key Technical Decisions:

1. **extractIdentifier()** - Smart function for extracting identifiers from filenames supporting various formats
2. **Composition over inheritance** - Widget composes features rather than inheriting
3. **Controlled components** - All forms managed through props and callbacks
4. **Single source of truth** - State stored in widget and passed down