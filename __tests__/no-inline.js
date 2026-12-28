import React from 'react';
import renderer from 'react-test-renderer';
import SyntaxHighlighter, { Prism } from '../src';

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

test('SyntaxHighlighter component renders correctly without inline styles when useInlineStyles=false', () => {
  const tree = renderer
    .create(
      <SyntaxHighlighter language="javascript" useInlineStyles={false}>
        {code}
      </SyntaxHighlighter>
    )
    .toJSON();
  expect(tree).toMatchSnapshot();
});

test('Prism omits theme code styles when useInlineStyles is false', () => {
  const tree = renderer
    .create(
      <Prism language="javascript" useInlineStyles={false}>
        {'const value = 1;'}
      </Prism>
    )
    .toJSON();

  expect(tree.children[0].props.className).toBe('language-javascript');
  expect(tree.children[0].props.style).toEqual({ whiteSpace: 'pre' });
});

test('Prism preserves line wrapping in CSS mode even with a supplied theme', () => {
  const theme = {
    'code[class*="language-"]': { color: 'red', whiteSpace: 'pre' },
    'code[class*="language-javascript"]': { fontWeight: 'bold' }
  };
  const tree = renderer
    .create(
      <Prism
        language="javascript"
        style={theme}
        useInlineStyles={false}
        wrapLongLines
      >
        {'const value = 1;'}
      </Prism>
    )
    .toJSON();

  expect(tree.children[0].props.style).toEqual({ whiteSpace: 'pre-wrap' });
});

test('Prism preserves explicit custom styles in CSS mode', () => {
  const tree = renderer
    .create(
      <Prism
        language="javascript"
        useInlineStyles={false}
        customStyle={{ margin: 0 }}
        codeTagProps={{
          className: 'custom-code',
          style: { color: 'blue', whiteSpace: 'normal' }
        }}
      >
        {'const value = 1;'}
      </Prism>
    )
    .toJSON();

  expect(tree.props.style).toEqual({ margin: 0 });
  expect(tree.children[0].props).toEqual({
    className: 'custom-code',
    style: { color: 'blue', whiteSpace: 'normal' }
  });
});

test('Prism retains theme code styles when inline styles are enabled', () => {
  const theme = {
    'code[class*="language-"]': { color: 'red' },
    'code[class*="language-javascript"]': { fontWeight: 'bold' }
  };
  const tree = renderer
    .create(
      <Prism language="javascript" style={theme}>
        {'const value = 1;'}
      </Prism>
    )
    .toJSON();

  expect(tree.children[0].props.style).toEqual({
    whiteSpace: 'pre',
    color: 'red',
    fontWeight: 'bold'
  });
});
