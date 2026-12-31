export type TelegramChatId = number | string;

export type TelegramDestination = {
  chatId: TelegramChatId;
  messageThreadId?: number;
};

export type OutboundMessageOptions = {
  disableNotification?: boolean;
  protectContent?: boolean;
  replyToMessageId?: number;
};

type OutboundMessageEnvelope<TContent> = {
  content: TContent;
  options?: OutboundMessageOptions;
};

export type LinkPreviewOptions = {
  isDisabled?: boolean;
  url?: string;
  preferSmallMedia?: boolean;
  preferLargeMedia?: boolean;
  showAboveText?: boolean;
};

export type TextOutboundMessageContent = {
  type: 'text';
  text: string;
  linkPreviewOptions?: LinkPreviewOptions;
};

export type TextOutboundMessage =
  OutboundMessageEnvelope<TextOutboundMessageContent>;

export type RichMarkdownOutboundMessageContent = {
  type: 'rich_markdown';
  markdown: string;
};

export type RichMarkdownOutboundMessage =
  OutboundMessageEnvelope<RichMarkdownOutboundMessageContent>;

export type OutboundMessage = TextOutboundMessage | RichMarkdownOutboundMessage;
