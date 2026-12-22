export const ClaudeChatResponse = ({ successJson, title = "同步对话响应", streaming = false, groupId = "" }) => {
  const prefix = groupId ? `[${groupId}] ` : "";
  const error400 = `{
    "type": "error",
    "error": {
      "type": "invalid_request_error",
      "message": "parameter 'ARGUMENT' is required"
    }
  }`;
  const error401 = `{
    "type": "error",
    "error": {
      "type": "authentication_error",
      "message": "Invalid API Key"
    }
  }`;
  const error402 = `{
    "type": "error",
    "error": {
      "type": "insufficient_balance",
      "message": "Insufficient balance"
    }
  }`;
  const error403 = `{
    "type": "error",
    "error": {
      "type": "quota_exceeded",
      "message": "Quota exceeded"
    }
  }`;
  const error404 = `{
    "type": "error",
    "error": {
      "type": "invalid_request_error",
      "message": "Invalid URL"
    }
  }`;
  const error429 = `{
    "type": "error",
    "error": {
      "type": "rate_limit_error",
      "message": "Too many requests"
    }
  }`;
  const error500 = `{
    "type": "error",
    "error": {
      "type": "internal_server_error",
      "message": "Internal server error"
    }
  }`;


  return (
    <>
      <h3>{title}</h3>

      <CodeGroup>
        <CodeBlock language={streaming ? "text" : "json"} filename={streaming ? `${prefix}200 - 流式响应 (SSE)` : `${prefix}200 - 成功`}>
          {successJson}
        </CodeBlock>
        <CodeBlock language="json" filename={`${prefix}400 - 请求错误`}>
          {error400}
        </CodeBlock>
        <CodeBlock language="json" filename={`${prefix}401 - 未授权`}>
          {error401}
        </CodeBlock>
        <CodeBlock language="json" filename={`${prefix}402 - 余额不足`}>
          {error402}
        </CodeBlock>
        <CodeBlock language="json" filename={`${prefix}403 - 超出配额`}>
          {error403}
        </CodeBlock>
        <CodeBlock language="json" filename={`${prefix}404 - 无效 URL`}>
          {error404}
        </CodeBlock>
        <CodeBlock language="json" filename={`${prefix}429 - 请求过于频繁`}>
          {error429}
        </CodeBlock>
        <CodeBlock language="json" filename={`${prefix}500 - 内部服务器错误`}>
          {error500}
        </CodeBlock>
      </CodeGroup>
    </>
  );
};