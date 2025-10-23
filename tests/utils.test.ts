import { shouldExcludeFile, formatReviewComment, truncateString } from '../src/utils';

describe('Utils', () => {
  describe('shouldExcludeFile', () => {
    test('should exclude files matching patterns', () => {
      const patterns = ['*.md', '*.txt', 'package-lock.json'];
      
      expect(shouldExcludeFile('README.md', patterns)).toBe(true);
      expect(shouldExcludeFile('docs.txt', patterns)).toBe(true);
      expect(shouldExcludeFile('package-lock.json', patterns)).toBe(true);
      expect(shouldExcludeFile('src/index.js', patterns)).toBe(false);
    });

    test('should return false when patterns is empty', () => {
      expect(shouldExcludeFile('README.md', [])).toBe(false);
      // @ts-expect-error allow null for test
      expect(shouldExcludeFile('README.md', null)).toBe(false);
    });
  });

  describe('formatReviewComment', () => {
    test('should format review comment correctly', () => {
      const filename = 'index.js';
      const review = 'This is a review';
      const expected = `## AI代码审查: index.js\n\nThis is a review\n\n---\n*此评论由AI代码审查自动生成*`;
      
      expect(formatReviewComment(filename, review)).toBe(expected);
    });
  });

  describe('truncateString', () => {
    test('should truncate long strings', () => {
      const longString = 'a'.repeat(4000);
      const truncated = truncateString(longString, 3000)!;
      
      expect(truncated.length).toBeLessThan(longString.length);
      expect(truncated.endsWith('... (内容已截断)')).toBe(true);
    });

    test('should not truncate short strings', () => {
      const shortString = 'This is a short string';
      expect(truncateString(shortString, 100)).toBe(shortString);
    });

    test('should handle null or undefined', () => {
      expect(truncateString(null)).toBe(null);
      expect(truncateString(undefined)).toBe(undefined);
    });
  });
});