/**
 * Test Suite for Demo Utilities
 */

import {
  isValidEmail,
  titleCase,
  deepClone,
  filterAdultUsers,
  calculateAverageAge,
  debounce,
  User
} from './demo-utils';

describe('Email Validation', () => {
  test('validates correct email addresses', () => {
    expect(isValidEmail('test@example.com')).toBe(true);
    expect(isValidEmail('user.name@domain.co.uk')).toBe(true);
  });

  test('rejects invalid email addresses', () => {
    expect(isValidEmail('invalid')).toBe(false);
    expect(isValidEmail('@example.com')).toBe(false);
    expect(isValidEmail('test@')).toBe(false);
  });
});

describe('Title Case', () => {
  test('capitalizes first letter of each word', () => {
    expect(titleCase('hello world')).toBe('Hello World');
    expect(titleCase('TYPESCRIPT IS AWESOME')).toBe('Typescript Is Awesome');
  });

  test('handles single word', () => {
    expect(titleCase('hello')).toBe('Hello');
  });
});

describe('Deep Clone', () => {
  test('clones simple objects', () => {
    const obj = { a: 1, b: 2 };
    const cloned = deepClone(obj);
    expect(cloned).toEqual(obj);
    expect(cloned).not.toBe(obj);
  });

  test('clones nested objects', () => {
    const obj = { a: 1, nested: { b: 2, c: 3 } };
    const cloned = deepClone(obj);
    cloned.nested.b = 999;
    expect(obj.nested.b).toBe(2);
  });

  test('clones arrays', () => {
    const arr = [1, 2, [3, 4]];
    const cloned = deepClone(arr);
    expect(cloned).toEqual(arr);
    expect(cloned).not.toBe(arr);
  });
});

describe('User Filtering', () => {
  const users: User[] = [
    { id: 1, name: 'Alice', email: 'alice@example.com', age: 25 },
    { id: 2, name: 'Bob', email: 'bob@example.com', age: 17 },
    { id: 3, name: 'Charlie', email: 'invalid-email', age: 30 },
    { id: 4, name: 'Diana', email: 'diana@example.com', age: 22 },
    { id: 5, name: 'Eve', email: 'eve@example.com' }
  ];

  test('filters adult users with valid emails', () => {
    const adults = filterAdultUsers(users);
    expect(adults).toHaveLength(2);
    expect(adults.map(u => u.name)).toEqual(['Alice', 'Diana']);
  });

  test('calculates average age correctly', () => {
    const avg = calculateAverageAge(users);
    expect(avg).toBe(23.5); // (25 + 17 + 30 + 22) / 4
  });

  test('handles empty array', () => {
    expect(calculateAverageAge([])).toBe(0);
  });
});

describe('Debounce', () => {
  jest.useFakeTimers();

  test('delays function execution', () => {
    const mockFn = jest.fn();
    const debouncedFn = debounce(mockFn, 100);

    debouncedFn();
    expect(mockFn).not.toHaveBeenCalled();

    jest.advanceTimersByTime(100);
    expect(mockFn).toHaveBeenCalledTimes(1);
  });

  test('cancels previous calls', () => {
    const mockFn = jest.fn();
    const debouncedFn = debounce(mockFn, 100);

    debouncedFn();
    debouncedFn();
    debouncedFn();

    jest.advanceTimersByTime(100);
    expect(mockFn).toHaveBeenCalledTimes(1);
  });

  jest.useRealTimers();
});
