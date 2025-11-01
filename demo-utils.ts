/**
 * Demo Utility Library - Showcasing Blackbox Capabilities
 * Created to demonstrate code generation, testing, and documentation
 */

export interface User {
  id: number;
  name: string;
  email: string;
  age?: number;
}

/**
 * Validates an email address format
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Capitalizes the first letter of each word in a string
 */
export function titleCase(str: string): string {
  return str
    .toLowerCase()
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

/**
 * Debounces a function call
 */
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: ReturnType<typeof setTimeout> | null = null;
  
  return function(...args: Parameters<T>) {
    if (timeout) clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}

/**
 * Deep clones an object
 */
export function deepClone<T>(obj: T): T {
  if (obj === null || typeof obj !== 'object') return obj;
  if (obj instanceof Date) return new Date(obj.getTime()) as any;
  if (obj instanceof Array) return obj.map(item => deepClone(item)) as any;
  
  const clonedObj = {} as T;
  for (const key in obj) {
    if (obj.hasOwnProperty(key)) {
      clonedObj[key] = deepClone(obj[key]);
    }
  }
  return clonedObj;
}

/**
 * Filters and validates users
 */
export function filterAdultUsers(users: User[]): User[] {
  return users.filter(user => 
    user.age !== undefined && 
    user.age >= 18 && 
    isValidEmail(user.email)
  );
}

/**
 * Calculates average age of users
 */
export function calculateAverageAge(users: User[]): number {
  const usersWithAge = users.filter(u => u.age !== undefined);
  if (usersWithAge.length === 0) return 0;
  
  const sum = usersWithAge.reduce((acc, user) => acc + (user.age || 0), 0);
  return Math.round((sum / usersWithAge.length) * 100) / 100;
}
