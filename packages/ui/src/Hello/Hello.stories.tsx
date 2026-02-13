import type { Meta, StoryObj } from "@storybook/react";
import { Hello } from "./Hello";

const meta: Meta<typeof Hello> = {
  title: "Components/Hello",
  component: Hello,
  tags: ["autodocs"],
  argTypes: {
    color: {
      control: "select",
      options: ["blue", "green", "red"],
    },
  },
};

export default meta;
type Story = StoryObj<typeof Hello>;

export const Default: Story = {
  args: {
    name: "World",
    color: "blue",
  },
};

export const Green: Story = {
  args: {
    name: "Developer",
    color: "green",
  },
};

export const Red: Story = {
  args: {
    name: "Storybook",
    color: "red",
  },
};
