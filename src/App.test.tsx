import { fireEvent, render } from '@testing-library/react';

import App from './App';
import axios from 'axios';

vi.mock('axios');

const mockedAxios = vi.mocked(axios, true);
describe('App', () => {
  test('should render the app, without errors', () => {
    const { container } = render(<App />);
    expect(container).toBeInTheDocument();
  });

  test('should make a successful submit to the backend', () => {
    mockedAxios.post.mockResolvedValue({});
    const { getByTestId } = render(<App />);
    const labelInput = getByTestId('labelInput');
    const requiredCheckbox = getByTestId('requiredCheckbox');
    const defaultValueInput = getByTestId('defaultValueInput');
    const continent = getByTestId('Africa');
    const orderSelect = getByTestId('orderSelect');
    const submitButton = getByTestId('submitButton');
    fireEvent.change(labelInput, { target: { value: 'Sales region' } });
    fireEvent.click(requiredCheckbox);
    fireEvent.change(defaultValueInput, { target: { value: 'Asia' } });
    fireEvent.change(orderSelect, { target: { value: 'alphabetical' } });
    fireEvent.click(continent);
    fireEvent.click(submitButton);
    expect(mockedAxios.post).toHaveBeenCalledWith(
      'http://localhost:5173/save_item',
      {
        itemData: {
          label: 'Sales region',
          required: true,
          defaultValue: 'Asia',
          order: 'alphabetical',
          choices: ['Africa', 'Asia'],
        },
      },
    );
  });
});
