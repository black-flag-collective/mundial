'use strict';

/**
 * The text from the first "{" through the last "}" — exactly what
 * /\{[\s\S]*\}/ matches — or null when there is no such span. Two index
 * lookups instead of a greedy regex, so a long reply with many "{" and no
 * closing "}" cannot trigger super-linear backtracking.
 */
function outermostBraces(text) {
  const start = text.indexOf('{');
  const end = text.lastIndexOf('}');
  return start !== -1 && end > start ? text.slice(start, end + 1) : null;
}

module.exports = { outermostBraces };
