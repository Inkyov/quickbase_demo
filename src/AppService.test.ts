import * as AppService from './AppService';

vi.spyOn(window, 'alert').mockImplementation(() => {});

describe('AppService', () => {
  describe('buildItem', () => {
    test('should add default value if it is a valid country and not already in choices', () => {
      const formData = {
        label: 'Test Label',
        required: false,
        defaultValue: 'Asia',
        order: 'Ascending',
        choices: [],
      };
      const countries = ['Asia', 'Europe', 'Africa'];
      const result = AppService.buildItem(formData, countries);
      expect(result.choices).toContain('Asia');
    });
    test('should not add default value if it is not a valid country', () => {
      const formData = {
        label: 'Test Label',
        required: false,
        defaultValue: 'InvalidCountry',
        order: 'Ascending',
        choices: [],
      };
      const countries = ['Asia', 'Europe', 'Africa'];
      const result = AppService.buildItem(formData, countries);
      expect(result.choices).toEqual([]);
    });
    test('should not add default value if it is already in choices', () => {
      const formData = {
        label: 'Test Label',
        required: false,
        defaultValue: 'Asia',
        order: 'Ascending',
        choices: ['Asia'],
      };
      const countries = ['Asia', 'Europe', 'Africa'];
      const result = AppService.buildItem(formData, countries);
      expect(result.choices).toEqual(['Asia']);
    });
  });

  describe('formIsValid', () => {
    test('should return false if label is empty', () => {
      const formData = {
        label: '',
        required: false,
        defaultValue: 'Asia',
        order: 'Ascending',
        choices: [],
      };
      expect(AppService.formIsValid(formData)).toBe(false);
    });
    test('should return false if choices exceed 50', () => {
      const formData = {
        label: 'Test Label',
        required: false,
        defaultValue: 'Asia',
        order: 'Ascending',
        choices: Array(51).fill('Choice'),
      };
      expect(AppService.formIsValid(formData)).toBe(false);
    });
  });
});
