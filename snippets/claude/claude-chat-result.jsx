export const ClaudeChatResult = ({ successJson }) => {
  const error400 = `{
    "error": {
        "code": "invalid_url",
        "message": "Invalid URL",
        "param": null,
        "type": "invalid_request_error"
    }
}`;
  const error401 = `{
    "error": {
        "code": "auth_invalid",
        "message": "Invalid API Key",
        "param": null,
        "type": "authentication_error"
    }
}`;
  const error404 = `{
    "error": {
        "code": "task_not_found",
        "message": "Task not found",
        "param": null,
        "type": "invalid_request_error"
    }
}`;

  return (
    <>
      <h2>响应示例</h2>

      <CodeGroup>
        <CodeBlock language="json" filename={"200 - 成功"}>
          {successJson}
        </CodeBlock>
        <CodeBlock language="json" filename="400 - 请求错误">
          {error400}
        </CodeBlock>
        <CodeBlock language="json" filename="401 - 未授权">
          {error401}
        </CodeBlock>
        <CodeBlock language="json" filename="404 - 任务未找到">
          {error404}
        </CodeBlock>
      </CodeGroup>
    </>
  )
}