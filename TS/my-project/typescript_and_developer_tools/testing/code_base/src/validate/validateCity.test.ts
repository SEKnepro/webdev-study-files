import { validateCityName } from './validateCity';
import { errors } from '../utils/dictionarty';


describe('validateCityName', () => {
  test('should return required error for empty input', () => {
    const result = validateCityName('');
    expect(result.isValid).toBe(false);
    expect(result.message).toBe(errors.city.required);
  });

  test.each<string>([
    '<script>',
    'City&',
    '"Test"',
    '>alert',
  ])('should return escape error for HTML special characters: %s', (city) => {
    const result = validateCityName(city);
    expect(result.isValid).toBe(false);
    expect(result.message).toBe(errors.city.escape);
  });

  test.each<string>([
    'Saint-Louis-du-Ha! Ha!',
    'Ağrı',
    'München',
    "O'Fallon",
    'A',
  ])('should accept valid city names with special characters: %s', (city) => {
    const result = validateCityName(city);
    expect(result.isValid).toBe(true);
    expect(result.message).toBe(errors.city.valid);
  });

  test('debug city validation', () => {
    const city = 'Saint-Louis-du-Ha! Ha!';
    const result = validateCityName(city);
    console.log('Validation result:', result);
    expect(result.isValid).toBe(true);
  });

  test.each<string>([
    'City@',
    'New#York',
    'Los$Angeles',
    'Moscow()',
  ])('should reject invalid characters in city names: %s', (city) => {
    const result = validateCityName(city);
    expect(result.isValid).toBe(false);
    expect(result.message).toBe(errors.city.invalid);
  });
});