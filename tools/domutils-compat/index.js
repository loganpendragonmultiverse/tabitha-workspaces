// Cheerio's selectors still import the DOM predicates from domutils 3.
// Keep traversal on the patched version and use domhandler's public predicates.
export * from 'domutils-current';
export {
  isTag,
  isText,
  isComment,
  isCDATA,
  isDocument,
  isDirective,
  hasChildren,
} from 'domhandler';
