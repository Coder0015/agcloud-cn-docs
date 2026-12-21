export const TextToVideoParams = ({ model }) => {
  const multimodalExample = `{
    "model": "${model}",
    "content": [
         {
            "type": "text",
            "text": "生成视频描述，越详细生成效果越好..."
        },
        {
            "type": "image_url",
            "image_url": {
                "url": "<path-to-your-image-url>"
            },
            "role": "reference_image"
        },
        {
            "type": "image_url",
            "image_url": {
                "url": "<path-to-your-image-url>"
            },
            "role": "reference_image"
        },
        {
          "type": "video_url",
          "video_url": {
              "url": "<path-to-your-image-url>"
          },
          "role": "reference_video"
        },
        {
          "type": "audio_url",
          "audio_url": {
              "url": "<path-to-your-image-url>"
          },
          "role": "reference_audio"
        }
    ],
    "generate_audio":true,
    "ratio": "16:9",
    "duration": 11,
    "watermark": false
}`

  return (
    <>
      <h2>Parameters</h2>
      <h3>Core Parameters</h3>
      <table>
        <thead>
          <tr>
            <th style={{textAlign:'left'}}>Field</th>
            <th style={{textAlign:'left'}}>Type</th>
            <th style={{textAlign:'left'}}>Required</th>
            <th style={{textAlign:'left'}}>Description</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><code>model</code></td>
            <td><code>string</code></td>
            <td>✅</td>
            <td>The model ID to use for the request. Value: <code>{model}</code>.</td>
          </tr>
          <tr>
            <td><code>content</code></td>
            <td><code>array</code></td>
            <td>✅</td>
            <td>Content of the current conversation with the model. For single-turn queries, this contains one instance. For multi-turn queries (e.g., chat), this contains the conversation history and the latest request.</td>
          </tr>
        </tbody>
      </table>

      <h3>Content Structure</h3>
      <table>
        <thead>
          <tr>
            <th style={{textAlign:'left'}}>Field</th>
            <th style={{textAlign:'left'}}>Type</th>
            <th style={{textAlign:'left'}}>Required</th>
            <th style={{textAlign:'left'}}>Description</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><code>&gt;content.type</code></td>
            <td><code>enum</code></td>
            <td>✅</td>
            <td>The type of the content part. Possible values: <code>text</code>, <code>image_url</code>, <code>video_url</code>, <code>audio_url</code>.</td>
          </tr>
          <tr>
            <td><code>&gt;content.text</code></td>
            <td><code>string</code></td>
            <td>-</td>
            <td>The text content of the part. Required when <code>type</code> is <code>text</code>.</td>
          </tr>
          <tr>
            <td><code>&gt;content.role</code></td>
            <td><code>enum</code></td>
            <td>-</td>
            <td>Required when type is not <code>text</code>. Position or intent of an image, video, or audio part. Allowed values: <code>first_frame</code>, <code>last_frame</code>, <code>reference_image</code>, <code>reference_video</code>, <code>reference_audio</code>.</td>
          </tr>
          <tr>
            <td><code>&gt;content.image_url</code></td>
            <td><code>object</code></td>
            <td>-</td>
            <td>The image content of the part. Required when <code>type</code> is <code>image_url</code>.</td>
          </tr>
          <tr>
            <td><code>&gt;&gt;content.image_url.url</code></td>
            <td><code>string</code></td>
            <td>-</td>
            <td>The URL of the image. Supports HTTP/HTTPS URLs or base64-encoded data URIs (e.g., <code>data:image/jpeg;base64,...</code>).</td>
          </tr>
          <tr>
            <td><code>&gt;content.video_url</code></td>
            <td><code>object</code></td>
            <td>-</td>
            <td>The video payload for the part. Required when <code>type</code> is <code>video_url</code>.</td>
          </tr>
          <tr>
            <td><code>&gt;&gt;content.video_url.url</code></td>
            <td><code>string</code></td>
            <td>-</td>
            <td>The URL of the video. Supports HTTP/HTTPS URLs.</td>
          </tr>
        </tbody>
      </table>

      <h3>Multimodal Input</h3>
      <CodeBlock language="json">
        {multimodalExample}
      </CodeBlock>

      <h3>Advanced Parameters</h3>
      <table>
        <thead>
          <tr>
            <th style={{textAlign:'left'}}>Field</th>
            <th style={{textAlign:'left'}}>Type</th>
            <th style={{textAlign:'left'}}>Required</th>
            <th style={{textAlign:'left'}}>Description</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><code>callback_url</code></td>
            <td><code>string</code></td>
            <td>-</td>
            <td>Callback URL for generation task notifications. When the video task status changes, the API sends a <code>POST</code> request to this endpoint.</td>
          </tr>
          <tr>
            <td><code>return_last_frame</code></td>
            <td><code>boolean</code></td>
            <td>-</td>
            <td>Whether to return the last frame of the generated video as an image. Default: <code>false</code>.</td>
          </tr>
          <tr>
            <td><code>execution_expires_after</code></td>
            <td><code>integer</code></td>
            <td>-</td>
            <td>Task timeout in seconds after submission, counted from the task <strong>created at</strong> timestamp. Default: <code>172800</code> (48 hours). Allowed range: <code>[3600, 259200]</code>.</td>
          </tr>
          <tr>
            <td><code>generate_audio</code></td>
            <td><code>boolean</code></td>
            <td>-</td>
            <td>Whether the generated video includes audio synchronized with the visuals. Default: <code>true</code>.</td>
          </tr>
          <tr>
            <td><code>ratio</code></td>
            <td><code>enum</code></td>
            <td>-</td>
            <td>Output aspect ratio. Default: <code>adaptive</code>. Allowed values: <code>adaptive</code>, <code>16:9</code>, <code>4:3</code>, <code>1:1</code>, <code>3:3</code>, <code>9:16</code>, <code>21:9</code>.</td>
          </tr>
          <tr>
            <td><code>resolution</code></td>
            <td><code>enum</code></td>
            <td>-</td>
            <td>Video resolution. Default: <code>720p</code>. Allowed values: <code>480p</code>, <code>720p</code>, <code>1080p</code>.</td>
          </tr>
          <tr>
            <td><code>duration</code></td>
            <td><code>integer</code></td>
            <td>-</td>
            <td>Video length in whole seconds: allowed range <code>[4, 15]</code>, or <code>-1</code> to let the model pick a suitable integer duration within valid bounds.</td>
          </tr>
          <tr>
            <td><code>frames</code></td>
            <td><code>integer</code></td>
            <td>-</td>
            <td>Use either <code>duration</code> or <code>frames</code>; if both are set, <code>frames</code> takes precedence. Prefer <code>frames</code> when you need sub‑second clip length control.</td>
          </tr>
          <tr>
            <td><code>seed</code></td>
            <td><code>integer</code></td>
            <td>-</td>
            <td>Random seed for reproducibility. Allowed range: <code>[-1, 2^32 - 1]</code>.</td>
          </tr>
          <tr>
            <td><code>watermark</code></td>
            <td><code>boolean</code></td>
            <td>-</td>
            <td>Whether the output video includes a watermark. Default: <code>false</code>.</td>
          </tr>
          <tr>
            <td><code>tools</code></td>
            <td><code>array</code></td>
            <td>-</td>
            <td>Tools the model may invoke for this request.</td>
          </tr>
          <tr>
            <td><code>safety_identifier</code></td>
            <td><code>string</code></td>
            <td>-</td>
            <td>Unique identifier for the end user (for safety and policy enforcement).</td>
          </tr>
        </tbody>
      </table>
    </>
  )
}
