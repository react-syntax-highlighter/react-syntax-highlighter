import React from 'react';
import renderer from 'react-test-renderer';
import SyntaxHighlighter from '../src';

const code = `const woah = fun => fun + 1;
const dude = woah(2) + 3;
function thisIsAFunction() {
  return [1,2,3].map(n => n + 1).filter(n !== 3);
}
console.log('making up fake code is really hard');

function itIs() {
  return 'no seriously really it is';
}
`;

test('SyntaxHighlighter component renders line numbers if showLineNumbers === true', () => {
  const tree = renderer
    .create(
      <SyntaxHighlighter language="javascript" showLineNumbers>
        {code}
      </SyntaxHighlighter>
    )
    .toJSON();
  expect(tree).toMatchSnapshot();
});

test('SyntaxHighlighter component does not render line numbers if showLineNumbers === undefined', () => {
  const tree = renderer
    .create(<SyntaxHighlighter language="javascript">{code}</SyntaxHighlighter>)
    .toJSON();
  expect(tree).toMatchSnapshot();
});

test('SyntaxHighlighter component does not render line numbers if showInlineNumbers === true && showLineNumbers === undefined', () => {
  const tree = renderer
    .create(
      <SyntaxHighlighter language="javascript" showInlineLineNumbers={true}>
        {code}
      </SyntaxHighlighter>
    )
    .toJSON();
  expect(tree).toMatchSnapshot();
});

test('SyntaxHighlighter component renders correctly', () => {
  const tree = renderer
    .create(
      <SyntaxHighlighter language="javascript" showLineNumbers>
        {code}
      </SyntaxHighlighter>
    )
    .toJSON();
  expect(tree).toMatchSnapshot();
});

test('SyntaxHighlighter allows lineNumberStyle as object', () => {
  const tree = renderer
    .create(
      <SyntaxHighlighter
        language="javascript"
        showLineNumbers
        lineNumberStyle={{ color: 'red' }}
      >
        {code}
      </SyntaxHighlighter>
    )
    .toJSON();
  expect(tree).toMatchSnapshot();
});

test('SyntaxHighlighter allows lineNumberStyle as function', () => {
  const tree = renderer
    .create(
      <SyntaxHighlighter
        language="javascript"
        showLineNumbers
        lineNumberStyle={() => ({ color: 'red' })}
      >
        {code}
      </SyntaxHighlighter>
    )
    .toJSON();
  expect(tree).toMatchSnapshot();
});

test('SyntaxHighlighter allows lineNumberStyle as function for inline line numbers', () => {
  const tree = renderer
    .create(
      <SyntaxHighlighter
        language="javascript"
        showLineNumbers
        showInlineLineNumbers
        lineNumberStyle={() => ({ color: 'red' })}
      >
        {code}
      </SyntaxHighlighter>
    )
    .toJSON();
  expect(tree).toMatchSnapshot();
});

test('wrapped numbered lines use one flex item for code and one break per row', () => {
  const tree = renderer
    .create(
      <SyntaxHighlighter language="javascript" showLineNumbers wrapLongLines>
        {'const a = 1;\n\n  const b = 2;'}
      </SyntaxHighlighter>
    )
    .toJSON();

  function text(node) {
    return typeof node === 'string'
      ? node
      : (node.children || []).map(text).join('');
  }

  const rows = tree.children[0].children;
  expect(rows).toHaveLength(3);
  rows.forEach(row => expect(row.children).toHaveLength(2));
  expect(rows.map(row => text(row.children[1]))).toEqual([
    'const a = 1;',
    '\n',
    '  const b = 2;'
  ]);
});

test('custom renderers still receive the original wrapped line endings', () => {
  const renderRows = jest.fn(() => null);
  renderer.create(
    <SyntaxHighlighter
      language="text"
      showLineNumbers
      wrapLongLines
      renderer={renderRows}
    >
      {'first\nsecond'}
    </SyntaxHighlighter>
  );
  const { rows } = renderRows.mock.calls[0][0];
  expect(rows[0].children[1].children[0].value).toBe('first\n');
});
