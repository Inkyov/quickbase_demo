import './Button.css';
import cx from 'classnames';

type ButtonType = {
  type: 'button' | 'submit' | 'reset';
  onClick?: () => void;
  styleAsText?: boolean;
  label: string;
  dataTestId: string;
};

const Button = ({
  label,
  type,
  onClick,
  styleAsText,
  dataTestId,
}: ButtonType) => (
  <button
    type={type}
    className={cx({
      ['submit']: type === 'submit',
      ['text-styles']: styleAsText,
    })}
    onClick={onClick}
    data-testid={dataTestId}
  >
    {label}
  </button>
);

export default Button;
