import type { Meta, StoryObj, } from '@storybook/react-vite';

import { Button } from './Button';
import { CalendarIcon } from '../CalendarIcon/CalendarIcon';
import { fn } from 'storybook/test';
import type { ComponentProps } from 'react';

type ButtonStoryArgs = ComponentProps<typeof Button> & {
  showStartIcon: boolean;
  showEndIcon: boolean;
  href?: string;
};

const meta = {
  title: 'Components/Button',
  component: Button,

  tags: ['autodocs'],

  parameters: {
    docs: {
      description: {
        component:
          'Универсальная кнопка. Поддерживает вид кнопки и ссылки, три визуальных варианта, три размера, два режима плотности и иконки.',
      },
    },
  },

  args: {
    as: 'button',
    href: 'https://example.com',
    children: 'Кнопка',
    variant: 'fill',
    size: 'M',
    density: 'default',
    disabled: false,
    showStartIcon: false,
    showEndIcon: false,
    onClick: fn(),
  },

  argTypes: {
    as: {
      description: 'Тип элемента',
      control: 'radio',
      options: ['button', 'a'],
    },

    href: {
      description: 'Адрес ссылки (для as="a")',
      control: 'text',
      if: { arg: 'as', eq: 'a' },
    },

    variant: {
      description: 'Визуальный вариант кнопки',
      control: 'select',
      options: ['fill', 'outline', 'text'],
    },

    size: {
      description: 'Размер кнопки',
      control: 'select',
      options: ['S', 'M', 'L'],
    },

    density: {
      description: 'Плотность кнопки',
      control: 'select',
      options: ['default', 'compact'],
    },

    children: {
      description: 'Текст кнопки',
      control: 'text',
    },

    disabled: {
      description: 'Отключает кнопку',
      control: 'boolean',
      if: { arg: 'as', eq: 'button' },
    },

    showStartIcon: {
      name: 'Start icon',
      description: 'Показывать иконку слева',
      control: 'boolean',
      table: { category: 'Иконки' },
    },

    showEndIcon: {
      name: 'End icon',
      description: 'Показывать иконку справа',
      control: 'boolean',
      table: { category: 'Иконки' },
    },

    startIcon: {
      control: false,
    },

    endIcon: {
      control: false,
    },

    ref: {
      control: false,
    },

    onClick: {
      control: false,
    },
  },

  render: ({
    showStartIcon,
    showEndIcon,
    href,
    ...args
  }) => {
    const iconProps = {
      startIcon: showStartIcon ? <CalendarIcon /> : undefined,
      endIcon: showEndIcon ? <CalendarIcon /> : undefined,
    };

    if (args.as === 'a') {
      return (
        <Button
          {...args}
          as="a"
          href={href || '#'}
          {...iconProps}
        />
      );
    }

    return (
      <Button
        {...args}
        as="button"
        {...iconProps}
      />
    );
  },
} satisfies Meta<ButtonStoryArgs>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Outline: Story = {
  args: {
    variant: 'outline',
  },
};

export const Text: Story = {
  args: {
    variant: 'text',
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
  },
};

export const WithStartIcon: Story = {
  args: {
    variant: 'outline',
    density: 'compact',
    children: 'Сегодня',
    showStartIcon: true,
  },
};

export const Link: Story = {
  args: {
    as: 'a',
    children: 'Перейти',
    href: 'https://example.com',
  },
};