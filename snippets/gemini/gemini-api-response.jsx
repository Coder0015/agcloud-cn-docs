export const GeminiApiResponse = ({ successJson, successTitle = "200 - 成功", streaming = false }) => {
  const error400 = `{
   "error": {
        "code": 400,
        "message": "Invalid request error",
        "status": "INVALID_ARGUMENT"
   }
}`;
  const error401 = `{
   "error": {
        "code": 401,
        "message": "Invalid API Key",
        "status": "UNAUTHENTICATED"
   }
}`;
  const error402 = `{
   "error": {
        "code": 402,
        "message": "Insufficient balance",
        "status": "INSUFFICIENT_BALANCE"
   }
}`;
  const error403 = `{
   "error": {
        "code": 403,
        "message": "Permission denied on this model",
        "status": "PERMISSION_DENIED"
   }
}`;
  const error404 = `{
   "error": {
        "code": 404,
        "message": "Invalid URL",
        "status": "INVALID_ARGUMENT"
   }
}`;
  const error429 = `{
   "error": {
        "code": 429,
        "message": "Too many requests",
        "status": "RATE_LIMIT_ERROR"
   }
}`;
  const error500 = `{
    "error": {
        "code": 500,
        "message": "Internal server error",
        "status": "INTERNAL_ERROR"
   }
}`;

  return (
    <>
      <h2>响应示例</h2>

      <CodeGroup>
        <CodeBlock language={streaming ? "text" : "json"} filename={streaming ? "200 - 流式响应 (SSE)" : successTitle}>
          {successJson}
        </CodeBlock>
        <CodeBlock language="json" filename="400 - 请求错误">
          {error400}
        </CodeBlock>
        <CodeBlock language="json" filename="401 - 未授权">
          {error401}
        </CodeBlock>
        <CodeBlock language="json" filename="402 - 余额不足">
          {error402}
        </CodeBlock>
        <CodeBlock language="json" filename="403 - 权限不足">
          {error403}
        </CodeBlock>
        <CodeBlock language="json" filename="404 - 无效 URL">
          {error404}
        </CodeBlock>
        <CodeBlock language="json" filename="429 - 请求过于频繁">
          {error429}
        </CodeBlock>
        <CodeBlock language="json" filename="500 - 内部服务器错误">
          {error500}
        </CodeBlock>
      </CodeGroup>
    </>
  );
};