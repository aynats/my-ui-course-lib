import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { Calendar } from './Calendar';
import { LocaleContext, ruRU } from './locale';

/**
 * Обёртка: подключает локаль и делает календарь контролируемым,
 * как в реальном приложении (App.tsx).
 */
function CalendarTestHarness({
	initialValue = null,
	initialMonth,
	onValueChange,
}: {
	initialValue?: Date | null;
	initialMonth?: Date;
	onValueChange: (date: Date) => void;
}) {
	const [value, setValue] = useState<Date | null>(initialValue);
	const [month, setMonth] = useState<Date>(
		initialMonth ?? new Date(2026, 10, 1),
	);

	return (
		<LocaleContext.Provider value={ruRU}>
			<div dir={ruRU.dir} lang={ruRU.locale}>
				<Calendar
					value={value}
					onValueChange={(date) => {
						setValue(date);
						onValueChange(date);
					}}
					month={month}
					onMonthChange={setMonth}
				/>
			</div>
		</LocaleContext.Provider>
	);
}

/**
 * Ищет кнопку дня по числу, месяцу и году через aria-label.
 * aria-label формируется Intl.DateTimeFormat('ru-RU', { fullDate }),
 * поэтому содержит день недели, число, месяц и год. Регулярка
 * устойчива к «г.» и пробелам.
 */
function getDayButton(day: number, monthName: string, year: number) {
	const pattern = new RegExp(
		`(^|\\s)${day}\\s+${monthName}\\s+${year}`,
		'u',
	);

	const buttons = screen.getAllByRole('button');

	const match = buttons.find((button) => {
		const label = button.getAttribute('aria-label') ?? '';
		return pattern.test(label);
	});

	if (!match) {
		const labels = buttons
			.map((b) => b.getAttribute('aria-label'))
			.filter(Boolean)
			.join('\n');
		throw new Error(
			`Не нашла день ${day} ${monthName} ${year}. Доступные aria-label:\n${labels}`,
		);
	}

	return match;
}

describe('<Calendar />', () => {
	it('стартует в ноябре, листает на декабрь и отдаёт в колбэк 15 декабря', async () => {
		const user = userEvent.setup();
		const onValueChange = vi.fn();

		render(
			<CalendarTestHarness
				initialValue={new Date(2026, 10, 15)}
				initialMonth={new Date(2026, 10, 1)}
				onValueChange={onValueChange}
			/>,
		);

		expect(
			screen.getByRole('heading', { name: /ноябрь 2026/i }),
		).toBeInTheDocument();

		await user.click(
			screen.getByRole('button', { name: 'Следующий месяц' }),
		);

		expect(
			screen.getByRole('heading', { name: /декабрь 2026/i }),
		).toBeInTheDocument();

		const dayButton = getDayButton(15, 'декабря', 2026);
		await user.click(dayButton);

		expect(onValueChange).toHaveBeenCalledTimes(1);

		const received = onValueChange.mock.calls[0][0] as Date;

		expect(received).toBeInstanceOf(Date);
		expect(received.getFullYear()).toBe(2026);
		expect(received.getMonth()).toBe(11);
		expect(received.getDate()).toBe(15);
		expect(received.getHours()).toBe(0);
		expect(received.getMinutes()).toBe(0);
		expect(received.getSeconds()).toBe(0);
		expect(received.getMilliseconds()).toBe(0);
	});

	it('не вызывает onValueChange при клике по disabled-дате (minDate)', async () => {
		const user = userEvent.setup();
		const onValueChange = vi.fn();
		render(
			<LocaleContext.Provider value={ruRU}>
				<div dir={ruRU.dir} lang={ruRU.locale}>
					<Calendar
						value={new Date(2026, 11, 20)}
						onValueChange={onValueChange}
						month={new Date(2026, 11, 1)}
						minDate={new Date(2026, 11, 10)}
						maxDate={new Date(2026, 11, 25)}
					/>
				</div>
			</LocaleContext.Provider>,
		);
		const disabledDay = getDayButton(5, 'декабря', 2026);
		expect(disabledDay).toHaveAttribute('aria-disabled', 'true');
		await user.click(disabledDay);
		expect(onValueChange).not.toHaveBeenCalled();
	});

	it('переключает месяц кнопкой "Предыдущий месяц"', async () => {
		const user = userEvent.setup();
		render(
			<CalendarTestHarness
				initialMonth={new Date(2026, 11, 1)}
				onValueChange={() => { }}
			/>,
		);
		expect(
			screen.getByRole('heading', { name: /декабрь 2026/i }),
		).toBeInTheDocument();
		await user.click(
			screen.getByRole('button', { name: 'Предыдущий месяц' }),
		);
		expect(
			screen.getByRole('heading', { name: /ноябрь 2026/i }),
		).toBeInTheDocument();
	});
});