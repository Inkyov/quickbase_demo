import './App.css';
import axios from 'axios';
import { buildItem, type FormData, formIsValid } from './AppService.ts';
import { useState, type ChangeEvent, useEffect, type FormEvent } from 'react';
import cx from 'classnames';
import Button from './components/Button.tsx';

const continents = [
  'Asia',
  'Australia',
  'Europe',
  'Africa',
  'North America',
  'South America'
];

const initialFormState = {
  label: '',
  required: false,
  defaultValue: '',
  order: 'Ascending',
  choices: [] as string[]
};

function App() {
  const [formData, setFormData] = useState<FormData>(initialFormState);

  useEffect(() => {
    const savedFormData = localStorage.getItem('formData');
    if (savedFormData) {
      setFormData(JSON.parse(savedFormData));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('formData', JSON.stringify(formData));
  }, [formData]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (formIsValid(formData)) {
      const itemData = buildItem(formData, continents);
      console.log('Submitting form data:', itemData);
      try {
        const {
          data: { body }
        } = await axios.post('http://localhost:5173/save_item', {
          itemData
        });
        setFormData((prevFormData) => ({ ...prevFormData, ...body.itemData }));
      } catch (error) {
        console.error('Error fetching data:', error);
        setFormData(initialFormState);
      }
    }
  };

  const handleChange = (
      event: ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = event.target;

    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: type === 'checkbox' ? event.target.checked : value
    }));
  };

  const selectChoice = (continent: string) => {
    setFormData((prevFormData) => ({
      ...prevFormData,
      choices: prevFormData.choices.includes(continent)
          ? prevFormData.choices.filter((choice) => choice !== continent)
          : [...prevFormData.choices, continent]
    }));
  };

  const resetForm = () => {
    setFormData(initialFormState);
  };

  return (
      <div className="container">
        <div className="form-wrapper">
          <div className="header">Field builder</div>
          <form onSubmit={handleSubmit}>
            <div className="row">
              <label htmlFor="label">Label</label>
              <input
                  type="text"
                  name="label"
                  id="label"
                  value={formData.label}
                  placeholder="Sales region"
                  data-testid="labelInput"
                  onChange={handleChange}
              />
            </div>
            <div className="row">
              <label htmlFor="required">Type</label> Multi Select{' '}
              <input
                  type="checkbox"
                  name="required"
                  id="required"
                  className="required"
                  onChange={handleChange}
                  data-testid="requiredCheckbox"
                  checked={formData.required}
              />
              {formData.required && 'A value is required'}
            </div>
            <div className="row">
              <label htmlFor="defaultValue">Default Value</label>
              <input
                  type="text"
                  name="defaultValue"
                  value={formData.defaultValue}
                  data-testid="defaultValueInput"
                  placeholder="Asia"
                  onChange={handleChange}
              />
            </div>
            <div className="row">
              <label>Choices</label>
              <div className="choices" id="choices">
                {continents.map((continent) => (
                    <div
                        className={cx('choice-item', {
                          ['selected']: formData.choices.includes(continent)
                        })}
                        key={continent}
                        data-key={continent}
                        data-testid={continent}
                        onClick={() => selectChoice(continent)}
                    >
                      {continent}
                    </div>
                ))}
              </div>
            </div>
            <div className="row">
              <label htmlFor="order">Order</label>
              <select
                  name="order"
                  onChange={handleChange}
                  value={formData.order}
                  data-testid="orderSelect"
              >
                <option data-testid="alphabeticalOption" value="alphabetical">
                  Display choices in Alphabetical
                </option>
                <option data-testid="descendingOption" value="descending">
                  Descending
                </option>
              </select>
            </div>
            <div className="buttons-container">
              <Button
                  type="submit"
                  dataTestId="submitButton"
                  label="Save changes"
              />
              or{' '}
              <Button
                  type="button"
                  dataTestId="resetButton"
                  onClick={resetForm}
                  label="Reset"
                  styleAsText
              />
            </div>
          </form>
        </div>
      </div>
  );
}

export default App;
