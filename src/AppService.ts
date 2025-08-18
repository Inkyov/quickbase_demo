export type Choice = {
  id: string;
  text: string;
};

export type FormData = {
  label: string;
  required: boolean;
  defaultValue: string;
  order: string;
  choices: string[];
};

export const buildItem = (formData: FormData, continents: string[]) => {
  if (
    shouldAddDefaultValue(formData.defaultValue, formData.choices, continents)
  ) {
    const element = document.querySelector(
      `.choice-item[data-key=${formData.defaultValue}]`,
    );
    element?.classList.add('selected');

    return {
      ...formData,
      choices: [...formData.choices, formData.defaultValue],
    };
  }

  return formData;
};

export const formIsValid = (formData: FormData) => {
  const choices = formData.choices || [];
  if (!formData.label) {
    alert('Label is required');
    return false;
  }
  if (choices.length > 50) {
    alert('You can only have up to 50 choices');
    return false;
  }

  return true;
};

const shouldAddDefaultValue = (
  defaultValue: string,
  choices: string[],
  continents: string[],
) => {
  return continents.includes(defaultValue) && !choices.includes(defaultValue);
};
