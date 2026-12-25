// The character references of an answer as CommonMark reads them (section 2.5): which spellings are references,
// what each stands for, and which the address of a link reads.

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { decodeReferences } from './characterReferences.ts';

test('a reference reads as CommonMark reads it, and any other spelling stays as written', () => {
  const cases: [string, string, string][] = [
    ['named', '&nbsp; &amp; &copy; &AElig; &euro; &hellip;', '\u00a0 & © Æ € …'],
    ['case of the name', '&AMP; &Dagger; &dagger;', '& ‡ †'],
    ['decimal', '&#35; &#1234; &#992;', '# Ӓ Ϡ'],
    ['hexadecimal', '&#X22; &#XD06; &#xcab;', '" ആ ಫ'],
    ['zero', '&#0;', '\ufffd'],
    ['surrogate', '&#xD800;', '\ufffd'],
    ['past Unicode', '&#x110000;', '\ufffd'],
    ['no semicolon', '&nbsp &copy', '&nbsp &copy'],
    ['no digit', '&x; &#; &#x;', '&x; &#; &#x;'],
    ['eight decimal digits', '&#87654321;', '&#87654321;'],
    ['seven hexadecimal digits', '&#x1000000;', '&#x1000000;'],
    ['not a hexadecimal number', '&#abcdef0;', '&#abcdef0;'],
    ['unknown name', '&ThisIsNotDefined; &hi?;', '&ThisIsNotDefined; &hi?;'],
    ['inherited name', '&constructor; &toString;', '&constructor; &toString;'],
    ['ampersands in a row', '&&amp;&', '&&&'],
    ['leading zeros', '&#0000035;', '#'],
  ];
  for (const [name, text, decoded] of cases) {
    assert.equal(decodeReferences(text), decoded, name);
  }
});

test('an address reads its references when each stands for printable ASCII and HTML reads no other', () => {
  const cases: [string, string, string][] = [
    ['ampersand', '?a=1&amp;b=2', '?a=1&b=2'],
    ['ampersand before a parameter', '?a=1&amp;b=2&page=3', '?a=1&b=2&page=3'],
    ['short name before an equals sign', '?lt=1&lt=2&amp;b', '?lt=1&lt=2&b'],
    ['beside a short name without its semicolon', '?a&amp;b&amp/c', '?a&amp;b&amp/c'],
    ['beside a number without its semicolon', '?a&amp;b&#65', '?a&amp;b&#65'],
    ['beside a reference kept as written', '?a=&#x41;&#xFC;', '?a=&#x41;&#xFC;'],
    ['beside an unknown name', '?a=&amp;&toString;', '?a=&amp;&toString;'],
    ['slash', '&sol;&#47;&#x2f;', '///'],
    ['space', 'a&#32;b', 'a b'],
    ['letter', 'b&uuml;cher&#252;', 'b&uuml;cher&#252;'],
    ['line feed', 'a&NewLine;b&#10;', 'a&NewLine;b&#10;'],
    ['tab', 'a&Tab;b&#9;', 'a&Tab;b&#9;'],
    ['delete', 'a&#127;', 'a&#127;'],
    ['no-break space', 'a&nbsp;b', 'a&nbsp;b'],
  ];
  for (const [name, text, decoded] of cases) {
    assert.equal(decodeReferences(text, true), decoded, name);
  }
});
