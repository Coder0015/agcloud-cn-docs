export const ByteDanceCancelTaskResponse = ({ successJson, successTitle = "200 - 成功"}) => {
  const error400 = `{
    "result":null,
    "requestId":"02da09ed44fcc5e4f8db2ee08885e41e-b2pjW",
    "error":{
        "code":400,
        "cause":"",
        "message":"任务已处于终态，无法取消",
        "status":"FAILED_PRECONDITION"
    }
}`;
  const error401 = `{
    "error": {
        "code": "auth_missing",
        "message": "Missing Authorization Header",
        "param": null,
        "type": "authentication_error"
    }
}`;
  const error402 = `{
   "error": {
        "code": "insufficient_balance",
        "message": "Insufficient balance",
        "param": null,
        "type": "authentication_error"
   }
}`;
  const error403 = `{
   "error": {
        "code": "permission_denied",
        "message": "Permission denied on this model",
        "param": null,
        "type": "authentication_error"
   }
}`;
  const error404 = `{
   "error": {
        "code": "invalid_url",
        "message": "Invalid URL",
        "param": null,
        "type": "invalid_request_error"
   }
}`;
  const error429 = `{
   "error": {
        "code": "rate_limit_exceeded",
        "message": "Too many requests",
        "param": null,
        "type": "rate_limit_error"
   }
}`;
  const error500 = `{
    "error": {
        "code": "internal_server_error",
        "message": "Internal server error",
        "param": null,
        "type": "server_error"
   }
}`;

  return (
    <>
      <h2>响应示例</h2>

      <CodeGroup>
        <CodeBlock language={"json"} filename={successTitle}>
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