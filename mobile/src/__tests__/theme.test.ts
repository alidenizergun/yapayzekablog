import { colors } from '../theme';

test('açık tema DESIGN.md renkleri', () => {
  expect(colors('light').accent).toBe('#CF2E13');
  expect(colors('light').bg).toBe('#FFFFFF');
});

test('koyu tema DESIGN.md renkleri', () => {
  expect(colors('dark').bg).toBe('#121212');
  expect(colors('dark').accentText).toBe('#FF7A62');
});
