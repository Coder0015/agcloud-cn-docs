export const PathParameters = ({ model = "gemini-2.0-flash" }) => {
  return (
    <>
      <h2>路径参数</h2>
      <p>端点：<code>{"https://api.suanliwadi.com/v1beta/models/{model}:{action}"}</code></p>

      <table>
        <thead>
          <tr>
            <th>操作</th>
            <th>示例</th>
            <th>说明</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><code>{`generateContent`}</code></td>
            <td>
              <code>{`/v1beta/models/${model}:generateContent`}</code>
            </td>
            <td>使用指定模型生成内容的操作。</td>
          </tr>
          <tr>
            <td><code>{`streamGenerateContent`}</code></td>
            <td>
              <code>{`/v1beta/models/${model}:streamGenerateContent`}</code>
            </td>
            <td>使用指定模型流式生成内容的操作。</td>
          </tr>
        </tbody>
      </table>
    </>
  )
}