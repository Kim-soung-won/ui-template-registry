import type { Meta, StoryObj } from "@storybook/react";
import React from "react";
import {
  Button,
  EditButton,
  DeleteButton,
  PlaygroundButton,
  SaveButton,
  CancelButton,
  CloseButton,
  ConfirmButton,
  SplitButton,
  ToggleButton,
} from "./StyleButton";
import { Trash2, Edit, Plus } from "lucide-react";

const buttonColors = [
  "slate",
  "gray",
  "red",
  "yellow",
  "green",
  "blue",
  "indigo",
  "purple",
  "pink",
  "cyan",
] as const;

const meta: Meta<typeof Button> = {
  title: "Components/Button/StyleButton",
  component: Button,
  // tags: ["autodocs"], // Disabled for performance
  argTypes: {
    color: {
      control: "select",
      options: buttonColors,
    },
    high: {
      control: "boolean",
    },
    disabled: {
      control: "boolean",
    },
    onClick: { action: "clicked" },
  },
};

export default meta;
type Story = StoryObj<typeof Button>;

export const Default: Story = {
  args: {
    children: "Default Button",
  },
};

export const HighSaturation: Story = {
  args: {
    children: "High Saturation",
    high: true,
    color: "blue",
  },
};

export const Colors: Story = {
  render: (args) => (
    <div className="flex flex-wrap gap-2">
      {buttonColors.map((color) => (
        <Button key={color} {...args} color={color}>
          {color}
        </Button>
      ))}
    </div>
  ),
};

export const EditVariant: StoryObj<typeof EditButton> = {
  render: (args) => <EditButton {...args}>Edit</EditButton>,
};

export const DeleteVariant: StoryObj<typeof DeleteButton> = {
  render: (args) => <DeleteButton {...args}>Delete</DeleteButton>,
};

export const PlaygroundVariant: StoryObj<typeof PlaygroundButton> = {
  render: (args) => <PlaygroundButton {...args}>Playground</PlaygroundButton>,
};

export const SaveVariant: StoryObj<typeof SaveButton> = {
  render: (args) => <SaveButton {...args}>Save</SaveButton>,
};

export const CancelVariant: StoryObj<typeof CancelButton> = {
  render: (args) => <CancelButton {...args}>Cancel</CancelButton>,
};

export const CloseVariant: StoryObj<typeof CloseButton> = {
  render: (args) => <CloseButton {...args}>Close</CloseButton>,
};

export const ConfirmVariant: StoryObj<typeof ConfirmButton> = {
  render: (args) => <ConfirmButton {...args}>Confirm</ConfirmButton>,
};

export const ToggleVariant: StoryObj<typeof ToggleButton> = {
  render: () => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [checked, setChecked] = React.useState(false);
    return (
      <ToggleButton
        checked={checked}
        handleToggleMode={() => setChecked(!checked)}
      />
    );
  },
};

export const SplitVariant: StoryObj<typeof SplitButton> = {
  render: (args) => (
    <SplitButton
      {...args}
      onClick={() => alert("Main action clicked")}
      dropdownItems={[
        {
          label: "Edit",
          icon: <Edit size={16} />,
          onClick: () => alert("Edit clicked"),
        },
        {
          label: "Delete",
          icon: <Trash2 size={16} />,
          onClick: () => alert("Delete clicked"),
          className: "text-red-500",
        },
      ]}
    >
      Split Button
    </SplitButton>
  ),
  parameters: {
    controls: { exclude: ["dropdownItems"] },
  },
  args: {
    color: "blue",
  },
};
