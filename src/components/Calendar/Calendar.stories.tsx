
import { useState } from 'react';
import type { ComponentProps } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';

import { Calendar } from './Calendar';

type CalendarStoryArgs = ComponentProps<typeof Calendar>;

function InteractiveCalendar(args: CalendarStoryArgs) {
	const [value, setValue] = useState<Date | null>(
		args.value,
	);

	const [month, setMonth] = useState<Date>(
		args.month ?? new Date(2026, 10, 1),
	);

	return (
		<Calendar
			{...args}
			value={value}
			month={month}
			onValueChange={(date) => {
				setValue(date);
				args.onValueChange(date);
			}}
			onMonthChange={(nextMonth) => {
				setMonth(nextMonth);
				args.onMonthChange?.(nextMonth);
			}}
		/>
	);
}

const meta = {
	title: 'Components/Calendar',
	component: Calendar,
	tags: ['autodocs'],

	parameters: {
		docs: {
			description: {
				component:
					'Календарь для выбора даты. Поддерживает навигацию по месяцам, ограничения дат, \
					клавиатурное управление и локализацию. Поддерживает разные локали, включая русский \
					(ru-RU), английский (en-US) и арабский (ar-EG). Учитывает направление письма: \
					LTR (слева направо) и RTL (справа налево).',
			},
		},
	},

	args: {
		value: new Date(2026, 10, 15),
		month: new Date(2026, 10, 1),
		onValueChange: fn(),
		onMonthChange: fn(),
		autoFocus: false,
	},

	argTypes: {
		value: {
			description: 'Текущая выбранная дата. null — дата не выбрана.',
			control: false,
			table: {
				category: 'Значения',
			},
		},

		onValueChange: {
			description: 'Вызывается при выборе даты. Получает объект Date.',
			control: false,
			table: {
				category: 'События',
			},
		},

		month: {
			description: 'Месяц, отображаемый в календаре.',
			control: false,
			table: {
				category: 'Значения',
			},
		},

		onMonthChange: {
			description: 'Вызывается при переключении месяца. Получает первый день нового месяца.',
			control: false,
			table: {
				category: 'События',
			},
		},

		minDate: {
			description: 'Самая ранняя доступная для выбора дата.',
			control: false,
			table: {
				category: 'Ограничения',
			},
		},

		maxDate: {
			description: 'Самая поздняя доступная для выбора дата.',
			control: false,
			table: {
				category: 'Ограничения',
			},
		},

		isDateDisabled: {
			description: 'Функция, возвращающая true для дат, которые нельзя выбрать.',
			control: false,
			table: {
				category: 'Ограничения',
			},
		},

		autoFocus: {
			description: 'Автоматически устанавливает фокус на выбранную дату.',
			control: 'boolean',
			table: {
				category: 'Поведение',
			},
		},

		className: {
			description: 'Дополнительный CSS-класс корневого элемента.',
			control: 'text',
			table: {
				category: 'Оформление',
			},
		},
	},

	render: (args) => <InteractiveCalendar {...args} />,
} satisfies Meta<CalendarStoryArgs>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
	parameters: {
		docs: {
			description: {
				story:
					'Интерактивный календарь. Можно переключать месяцы, выбирать дату и наблюдать за изменением выбранного значения. Начальное состояние — 15 ноября 2026 года.',
			},
		},
	},
};

export const WithoutSelectedDate: Story = {
	parameters: {
		docs: {
			description: {
				story:
					'Календарь открыт без выбранной даты. Пользователь может выбрать любой доступный день.',
			},
		},
	},
	args: {
		value: null,
	},
};

export const DateRestrictions: Story = {
	parameters: {
		docs: {
			description: {
				story:
					'Можно выбирать даты только с 5 по 25 декабря 2026 года. Даты до 5-го и после 25-го числа недоступны.',
			},
		},
	},
	args: {
		value: new Date(2026, 11, 15),
		month: new Date(2026, 11, 1),
		minDate: new Date(2026, 11, 5),
		maxDate: new Date(2026, 11, 25),
	},
};

export const DisabledDates: Story = {
	parameters: {
		docs: {
			description: {
				story:
					'Все воскресенья отключены для выбора. Остальные дни недели доступны.',
			},
		},
	},
	args: {
		isDateDisabled: (date) => date.getDay() === 0,
	},
};

export const AutoFocus: Story = {
	parameters: {
		docs: {
			description: {
				story:
					'При отображении календаря фокус автоматически устанавливается на текущую выбранную дату.',
			},
		},
	},
	args: {
		autoFocus: true,
	},
};
