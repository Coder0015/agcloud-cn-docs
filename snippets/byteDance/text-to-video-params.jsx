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
      <h2>参数</h2>
      <h3>核心参数</h3>
      <table>
        <thead>
          <tr>
            <th style={{textAlign:'left'}}>字段</th>
            <th style={{textAlign:'left'}}>类型</th>
            <th style={{textAlign:'left'}}>必填</th>
            <th style={{textAlign:'left'}}>说明</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><code>model</code></td>
            <td><code>string</code></td>
            <td>✅</td>
            <td>用于请求的模型 ID。值：<code>{model}</code>。</td>
          </tr>
          <tr>
            <td><code>content</code></td>
            <td><code>array</code></td>
            <td>✅</td>
            <td>当前与模型对话的内容。对于单轮查询，其中包含一个实例；对于多轮查询（例如聊天），其中包含对话历史及最新请求。</td>
          </tr>
        </tbody>
      </table>

      <h3>内容结构</h3>
      <table>
        <thead>
          <tr>
            <th style={{textAlign:'left'}}>字段</th>
            <th style={{textAlign:'left'}}>类型</th>
            <th style={{textAlign:'left'}}>必填</th>
            <th style={{textAlign:'left'}}>说明</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><code>&gt;content.type</code></td>
            <td><code>enum</code></td>
            <td>✅</td>
            <td>内容部分的类型。可能的值：<code>text</code>、<code>image_url</code>、<code>video_url</code>、<code>audio_url</code>。</td>
          </tr>
          <tr>
            <td><code>&gt;content.text</code></td>
            <td><code>string</code></td>
            <td>-</td>
            <td>该部分的文本内容。当 <code>type</code> 为 <code>text</code> 时必填。</td>
          </tr>
          <tr>
            <td><code>&gt;content.role</code></td>
            <td><code>enum</code></td>
            <td>-</td>
            <td>当 type 不是 <code>text</code> 时必填。表示图像、视频或音频部分的位置或用途。允许值：<code>first_frame</code>、<code>last_frame</code>、<code>reference_image</code>、<code>reference_video</code>、<code>reference_audio</code>。</td>
          </tr>
          <tr>
            <td><code>&gt;content.image_url</code></td>
            <td><code>object</code></td>
            <td>-</td>
            <td>该部分的图像内容。当 <code>type</code> 为 <code>image_url</code> 时必填。</td>
          </tr>
          <tr>
            <td><code>&gt;&gt;content.image_url.url</code></td>
            <td><code>string</code></td>
            <td>-</td>
            <td>图像的 URL。支持 HTTP/HTTPS URL 或经 Base64 编码的数据 URI（例如 <code>data:image/jpeg;base64,...</code>）。</td>
          </tr>
          <tr>
            <td><code>&gt;content.video_url</code></td>
            <td><code>object</code></td>
            <td>-</td>
            <td>该部分的视频数据。当 <code>type</code> 为 <code>video_url</code> 时必填。</td>
          </tr>
          <tr>
            <td><code>&gt;&gt;content.video_url.url</code></td>
            <td><code>string</code></td>
            <td>-</td>
            <td>视频的 URL。支持 HTTP/HTTPS URL。</td>
          </tr>
        </tbody>
      </table>

      <h3>多模态输入</h3>
      <CodeBlock language="json">
        {multimodalExample}
      </CodeBlock>

      <h3>高级参数</h3>
      <table>
        <thead>
          <tr>
            <th style={{textAlign:'left'}}>字段</th>
            <th style={{textAlign:'left'}}>类型</th>
            <th style={{textAlign:'left'}}>必填</th>
            <th style={{textAlign:'left'}}>说明</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><code>callback_url</code></td>
            <td><code>string</code></td>
            <td>-</td>
            <td>用于接收生成任务通知的回调 URL。当视频任务状态发生变化时，API 会向此端点发送 <code>POST</code> 请求。</td>
          </tr>
          <tr>
            <td><code>return_last_frame</code></td>
            <td><code>boolean</code></td>
            <td>-</td>
            <td>是否将生成视频的最后一帧作为图像返回。默认值：<code>false</code>。</td>
          </tr>
          <tr>
            <td><code>execution_expires_after</code></td>
            <td><code>integer</code></td>
            <td>-</td>
            <td>任务提交后的超时时间，以秒为单位，从任务<strong>创建时间</strong>的时间戳开始计算。默认值：<code>172800</code>（48 小时）。允许范围：<code>[3600, 259200]</code>。</td>
          </tr>
          <tr>
            <td><code>generate_audio</code></td>
            <td><code>boolean</code></td>
            <td>-</td>
            <td>生成的视频是否包含与画面同步的音频。默认值：<code>true</code>。</td>
          </tr>
          <tr>
            <td><code>ratio</code></td>
            <td><code>enum</code></td>
            <td>-</td>
            <td>输出宽高比。默认值：<code>adaptive</code>。允许值：<code>adaptive</code>、<code>16:9</code>、<code>4:3</code>、<code>1:1</code>、<code>3:3</code>、<code>9:16</code>、<code>21:9</code>。</td>
          </tr>
          <tr>
            <td><code>resolution</code></td>
            <td><code>enum</code></td>
            <td>-</td>
            <td>视频分辨率。默认值：<code>720p</code>。允许值：<code>480p</code>、<code>720p</code>、<code>1080p</code>。</td>
          </tr>
          <tr>
            <td><code>duration</code></td>
            <td><code>integer</code></td>
            <td>-</td>
            <td>视频时长（单位：整秒）：允许范围 <code>[4, 15]</code>，或设置为 <code>-1</code>，让模型在有效范围内选择合适的整数时长。</td>
          </tr>
          <tr>
            <td><code>frames</code></td>
            <td><code>integer</code></td>
            <td>-</td>
            <td>请使用 <code>duration</code> 或 <code>frames</code> 之一；如果同时设置两者，以 <code>frames</code> 为准。需要亚秒级的片段时长控制时，建议使用 <code>frames</code>。</td>
          </tr>
          <tr>
            <td><code>seed</code></td>
            <td><code>integer</code></td>
            <td>-</td>
            <td>用于保证结果可复现的随机种子。允许范围：<code>[-1, 2^32 - 1]</code>。</td>
          </tr>
          <tr>
            <td><code>watermark</code></td>
            <td><code>boolean</code></td>
            <td>-</td>
            <td>输出视频是否包含水印。默认值：<code>false</code>。</td>
          </tr>
          <tr>
            <td><code>tools</code></td>
            <td><code>array</code></td>
            <td>-</td>
            <td>模型可在此请求中调用的工具。</td>
          </tr>
          <tr>
            <td><code>safety_identifier</code></td>
            <td><code>string</code></td>
            <td>-</td>
            <td>最终用户的唯一标识符（用于安全保障和策略执行）。</td>
          </tr>
        </tbody>
      </table>
    </>
  )
}
