# SVG contribution guide

Every icon in this folder is original JR Icons artwork. By contributing, you confirm that
the artwork was created independently and was not copied or traced from another icon library.

## Drawing rules

- Use the exact `0 0 24 24` viewBox.
- Use no fixed colors. The root must use `stroke="currentColor"` and `fill="none"`.
- Use a consistent stroke width of `2`, with round linecaps and linejoins.
- Keep shapes optically aligned and balanced on the 24-pixel canvas.
- Avoid unnecessary groups, inline styles, and transformations.
- Use transformations only when essential and explain them in the pull request.
- Remove editor metadata and comments before submitting.
- Never include scripts, event handlers, embedded data, or external references.
- Only use `path`, `circle`, `line`, `polyline`, and `rect` drawing elements.
- Use a kebab-case file name and add matching category/tag metadata to `metadata.json`.

Run `pnpm icons:check` before opening a pull request.
