import type {
  OutboundMessage,
  OutboundMessageOptions,
  TelegramDestination,
  TextOutboundMessageContent,
} from '../telegram.types.js';

type TelegramMessageRequest = {
  endpoint: string;
  body: Record<string, unknown>;
};

export function createMessageRequest(
  message: OutboundMessage,
  destination: TelegramDestination,
): TelegramMessageRequest {
  switch (message.content.type) {
    case 'text': {
      const body = createTextMessageBody(message.content);
      return createRequest('/sendMessage', body, destination, message.options);
    }
    case 'rich_markdown':
      return createRequest(
        '/sendRichMessage',
        { rich_message: { markdown: message.content.markdown } },
        destination,
        message.options,
      );
  }
}

function createRequest(
  endpoint: string,
  contentBody: Record<string, unknown>,
  destination: TelegramDestination,
  options: OutboundMessageOptions | undefined,
) {
  const body: Record<string, unknown> = {
    chat_id: destination.chatId,
    ...contentBody,
  };

  if (destination.messageThreadId) {
    body.message_thread_id = destination.messageThreadId;
  }

  if (options?.disableNotification)
    body.disable_notification = options.disableNotification;
  if (options?.protectContent) body.protect_content = options.protectContent;
  if (options?.replyToMessageId)
    body.reply_parameters = { message_id: options.replyToMessageId };

  return { endpoint, body };
}

function createTextMessageBody(message: TextOutboundMessageContent) {
  const { isDisabled, url, preferSmallMedia, preferLargeMedia, showAboveText } =
    message.linkPreviewOptions || {};
  const options = {
    is_disabled: isDisabled,
    url,
    prefer_small_media: preferSmallMedia,
    prefer_large_media: preferLargeMedia,
    show_above_text: showAboveText,
  };

  const body = {
    text: message.text,
    link_preview_options: options,
  };

  return body;
}
