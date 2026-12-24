import React from 'react';
import renderer from 'react-test-renderer';
import { Light as SyntaxHighlighter } from '../src';

function getRows(code, props) {
  const render = jest.fn(() => null);
  renderer.create(
    <SyntaxHighlighter language="text" renderer={render} {...props}>
      {code}
    </SyntaxHighlighter>
  );
  return render.mock.calls[0][0].rows;
}

test('unwrapped text can have more lines than the argument limit', () => {
  const count = 150000;
  const rows = getRows('x\n'.repeat(count) + 'end', { wrapLines: false });
  expect(rows).toHaveLength(count + 1);
  expect(rows[count - 1].value).toBe('x\n');
  expect(rows[count].value).toBe('end');
});

test('a split token keeps its style when the next token continues the line', () => {
  const token = (name, value) => ({
    type: 'element',
    tagName: 'span',
    properties: { className: [name] },
    children: [{ type: 'text', value }]
  });
  const astGenerator = {
    highlight: () => [token('a', 'one\ntwo'), token('b', 'three\nfour')]
  };
  const rows = getRows('one\ntwothree\nfour', {
    language: 'custom',
    astGenerator,
    wrapLines: true,
    showLineNumbers: true,
    startingLineNumber: 7
  });
  expect(rows).toHaveLength(3);
  expect(rows.map(row => row.children[0].children[0].value)).toEqual([7, 8, 9]);
  expect(rows[1].children.slice(1)).toEqual([
    token('a', 'two'),
    token('b', 'three\n')
  ]);
});

test('unwrapped line numbers count lines, not tokens', () => {
  const astGenerator = {
    highlight: () => ['a', 'b\n', '\nc'].map(value => ({ type: 'text', value }))
  };
  const rows = getRows('ab\n\nc', {
    language: 'custom',
    astGenerator,
    wrapLines: false,
    showLineNumbers: true
  });
  const values = rows.map(row =>
    row.type === 'text' ? row.value : row.children[0].value
  );
  expect(values).toEqual([1, 'a', 'b\n', 2, '', '\n', 3, 'c']);
});
