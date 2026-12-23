---
name: formating
description: Match indentation to the previous commit when editing existing files or addressing pull request feedback.
---

# Preserve indentation

Compare the affected block with its version before the change. Use `git show HEAD:path/to/file` for uncommitted edits. For a change already in a PR, use `git show <commit>^:path/to/file` with the commit that introduced the change.

Match the surrounding tabs or spaces, indentation width and continuation alignment. When moving a block into a new scope, shift it by the required nesting level while preserving its relative indentation. For new files, follow a nearby file of the same type.

Review the diff for unrelated whitespace changes. Preserve existing user edits and avoid reformatting untouched lines.
