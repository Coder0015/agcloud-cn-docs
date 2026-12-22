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
      <h2>Response Examples</h2>

      <CodeGroup>
        <CodeBlock language="json" filename={"200 - Success"}>
          {successJson}
        </CodeBlock>
        <CodeBlock language="json" filename="400 - Bad Request">
          {error400}
        </CodeBlock>
        <CodeBlock language="json" filename="401 - Unauthorized">
          {error401}
        </CodeBlock>
        <CodeBlock language="json" filename="404 - Task Not Found">
          {error404}
        </CodeBlock>
      </CodeGroup>
    </>
  )
}