import { validateDate } from './validateDate';
import { errors } from '../utils/dictionarty';

describe('validateDate', () => {
  test('should return required error for empty input', () => {
    const result = validateDate('');
    expect(result.isValid).toBe(false);
    expect(result.message).toBe(errors.date.required);
  });

  test.each<string>([
    '12.05.2023!',
    '@12.05.2023',
    '12/05/2023',
    '12.05.2023a',
  ])('should reject invalid characters: %s', (date) => {
    const result = validateDate(date);
    expect(result.isValid).toBe(false);
    expect(result.message).toBe(errors.date.invalidCharacters);
  });

  test.each<string>([
    '12052023',
    '12.5.2023',
    '12.05.23',
    '2023.05.12',
  ])('should reject invalid date format: %s', (date) => {
    const result = validateDate(date);
    expect(result.isValid).toBe(false);
    expect(result.message).toBe(errors.date.pattern);
  });

  test.each<string>([
    '32.01.2023', // Invalid day
    '01.13.2023', // Invalid month
    '29.02.2023', // Not a leap year
  ])('should reject invalid dates: %s', (date) => {
    const result = validateDate(date);
    expect(result.isValid).toBe(false);
    expect(result.message).toBe(errors.date.invalid);
  });

  test('should reject past dates', () => {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const day = String(yesterday.getDate()).padStart(2, '0');
    const month = String(yesterday.getMonth() + 1).padStart(2, '0');
    const pastDate = `${day}.${month}.${yesterday.getFullYear()}`;

    const result = validateDate(pastDate);
    expect(result.isValid).toBe(false);
    expect(result.message).toBe(errors.date.past);
  });

  test('should accept valid future dates', () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const day = String(tomorrow.getDate()).padStart(2, '0');
    const month = String(tomorrow.getMonth() + 1).padStart(2, '0');
    const futureDate = `${day}.${month}.${tomorrow.getFullYear()}`;

    const result = validateDate(futureDate);
    expect(result.isValid).toBe(true);
    expect(result.message).toBe(errors.date.valid);
  });
});