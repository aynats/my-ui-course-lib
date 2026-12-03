import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { Button } from './Button';

describe('<Button />', () => {
	it('вызывает onClick при клике по обычной кнопке', async () => {
		const user = userEvent.setup();
		const onClick = vi.fn();
		render(
			<Button onClick={onClick}>
				Сохранить
			</Button>
		);
		await user.click(screen.getByRole('button', { name: 'Сохранить' }));
		expect(onClick).toHaveBeenCalledTimes(1);
	});

	it('НЕ вызывает onClick при клике по disabled-кнопке', async () => {
		const user = userEvent.setup();
		const onClick = vi.fn();
		render(
			<Button disabled onClick={onClick}>
				Сохранить
			</Button>,
		);
		const button = screen.getByRole('button', { name: 'Сохранить' });
		expect(button).toBeDisabled();
		await user.click(button);
		expect(onClick).not.toHaveBeenCalled();
	});

	it('рендерит ссылку при as="a" и вызывает onClick по ней', async () => {
		const user = userEvent.setup();
		const onClick = vi.fn((event: React.MouseEvent) => {
    event.preventDefault();
  });
		render(
			<Button as="a" href="/docs" onClick={onClick}>
				Перейти
			</Button>,
		);
		const link = screen.getByRole('link', { name: 'Перейти' });
		expect(link).toHaveAttribute('href', '/docs');
		await user.click(link);
		expect(onClick).toHaveBeenCalledTimes(1);
	});
});