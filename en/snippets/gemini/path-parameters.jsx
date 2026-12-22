export const PathParameters = ({ model = "gemini-2.0-flash" }) => {
  return (
    <>
      <h2>Path Parameters</h2>
      <p>Endpoint: <code>{"https://api.suanliwadi.com/v1beta/models/{model}:{action}"}</code></p>

      <table>
        <thead>
          <tr>
            <th>Action</th>
            <th>Example</th>
            <th>Description</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><code>{`generateContent`}</code></td>
            <td>
              <code>{`/v1beta/models/${model}:generateContent`}</code>
            </td>
            <td>The action to generate content using the specified model.</td>
          </tr>
          <tr>
            <td><code>{`streamGenerateContent`}</code></td>
            <td>
              <code>{`/v1beta/models/${model}:streamGenerateContent`}</code>
            </td>
            <td>The action to stream generated content using the specified model.</td>
          </tr>
        </tbody>
      </table>
    </>
  )
}