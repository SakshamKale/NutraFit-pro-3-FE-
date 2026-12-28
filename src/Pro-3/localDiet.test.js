import { localDietReply } from './localDiet';

test('replies to a protein question', () => {
  const reply = localDietReply([{ role: 'user', content: 'How much protein should I eat?' }]);
  expect(reply.toLowerCase()).toMatch(/protein/);
});

test('always returns a reply for free-form questions', () => {
  const reply = localDietReply([{ role: 'user', content: 'I feel low energy in the afternoon' }]);
  expect(reply.length).toBeGreaterThan(20);
});
