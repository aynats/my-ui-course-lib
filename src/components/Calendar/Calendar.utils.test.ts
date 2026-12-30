import { describe, expect, it } from 'vitest';
import { isDayDisabled, } from './Calendar.utils';

/** Утилита: превращает строку 'YYYY-MM-DD' в Date (локально и без UTC-сдвигов) */
function d(iso: string): Date {
	const [year, month, day] = iso.split('-').map(Number);
	return new Date(year, month - 1, day);
}

describe('isDayDisabled', () => {
	it('возвращает false, если ограничений нет', () => {
		expect(isDayDisabled(d('2026-02-15'), {})).toBe(false);
	});

	it('блокирует даты раньше minDate', () => {
		const minDate = d('2026-02-10');

		expect(isDayDisabled(d('2026-02-09'), { minDate })).toBe(true);
		expect(isDayDisabled(d('2026-02-10'), { minDate })).toBe(false);
		expect(isDayDisabled(d('2026-02-11'), { minDate })).toBe(false);
	});

	it('блокирует даты позже maxDate', () => {
		const maxDate = d('2026-02-20');

		expect(isDayDisabled(d('2026-02-19'), { maxDate })).toBe(false);
		expect(isDayDisabled(d('2026-02-20'), { maxDate })).toBe(false);
		expect(isDayDisabled(d('2026-02-21'), { maxDate })).toBe(true);
	});

	it('учитывает isDateDisabled (например, все воскресенья)', () => {
		const isSunday = (date: Date) => date.getDay() === 0;

		// 2026-02-15 — Вс
		expect(isDayDisabled(d('2026-02-15'), { isDateDisabled: isSunday })).toBe(true);
		// 2026-02-16 — Пн
		expect(isDayDisabled(d('2026-02-16'), { isDateDisabled: isSunday })).toBe(false);
	});

	it('комбинирует minDate и isDateDisabled', () => {
		const minDate = d('2026-02-10');
		const isSunday = (date: Date) => date.getDay() === 0;

		// 2026-02-08 — Вс, но раньше minDate
		expect(isDayDisabled(d('2026-02-08'), { minDate, isDateDisabled: isSunday })).toBe(true);
		// 2026-02-15 — Вс и >= minDate
		expect(isDayDisabled(d('2026-02-15'), { minDate, isDateDisabled: isSunday })).toBe(true);
		// 2026-02-16 — Пн и >= minDate
		expect(isDayDisabled(d('2026-02-16'), { minDate, isDateDisabled: isSunday })).toBe(false);
	});

	it('игнорирует время суток в переданной дате (сравнивает по дню)', () => {
		const minDate = d('2026-02-10');
		const withTime = new Date(2026, 1, 10, 23, 59, 59);

		expect(isDayDisabled(withTime, { minDate })).toBe(false);
	});
});
