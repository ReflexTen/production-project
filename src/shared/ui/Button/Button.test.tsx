import { render, screen } from '@testing-library/react';
import { Button, ThemeButton } from './Button';

describe('Button', () => {
  test('render btn with text', () => {
    render(<Button>TEST</Button>);
    expect(screen.getByText('TEST')).toBeInTheDocument();
  });

  test('render btn with class', () => {
    render(
      <Button className="cool" theme={ThemeButton.CLEAR}>
        TEST
      </Button>
    );
    expect(screen.getByText('TEST')).toHaveClass('cool');
    screen.debug();
  });
});
