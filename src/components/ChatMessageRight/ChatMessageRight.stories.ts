import type { Meta, StoryObj } from "@storybook/react";
import { ChatMessageRight } from ".";

const meta: Meta<typeof ChatMessageRight> = {
  title: "Components/ChatMessageRight",
  component: ChatMessageRight,
};

export default meta;

type Story = StoryObj<typeof ChatMessageRight>;

export const Default: Story = {
  args: {
    className: {},
    hasDiv: true,
    divClassName: {},
    text: "Hafta sonu için bir planın var mı? Belki bir kahve içmeye çıkabiliriz, uzun zamandır görüşemedik.",
    frameClassName: {},
    avatarColor: "grey",
  },
};
