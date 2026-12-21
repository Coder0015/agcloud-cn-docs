export const GeminiFileAnalysis = ({ model = "gemini-2.5-flash" }) => {
  const curlExample = `curl --request POST \\
  --url https://api.suanliwadi.com/v1beta/models/${model}:generateContent \\
  --header 'Authorization: Bearer <YOUR_API_KEY>' \\
  --header 'Content-Type: application/json' \\
  --data '{
    "contents": [
      {
        "role": "user",
        "parts": [
          {
            "fileData": {
              "mimeType": "application/pdf",
              "fileUri": "https://pdfobject.com/pdf/sample.pdf"
            }
          },
          {
            "text": "Extract key information from pdf file"
          }
        ]
      }
    ],
    "generationConfig": {
      "thinkingConfig": {
        "includeThoughts": true,
        "thinkingBudget": 1000
      }
    }
  }'`;

  const pythonExample = `import requests

url = "https://api.suanliwadi.com/v1beta/models/${model}:generateContent"

payload = {
    "contents": [
        {
            "role": "user",
            "parts": [
              {
                "fileData": {
                  "mimeType": "application/pdf",
                  "fileUri": "https://pdfobject.com/pdf/sample.pdf"
                }
              },
              {
                "text": "Extract key information from pdf file"
              }
            ]
        }
    ],
    "generationConfig": {
        "thinkingConfig": {
            "includeThoughts": True,
            "thinkingBudget": 1000
        }
    }
}

headers = {
    "Authorization": "Bearer <YOUR_API_KEY>",
    "Content-Type": "application/json",
}

response = requests.post(url, json=payload, headers=headers)

print(response.json())`;

  const jsExample = `const response = await fetch('https://api.suanliwadi.com/v1beta/models/${model}:generateContent', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer <YOUR_API_KEY>',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    contents: [
      {
        role: 'user',
        parts: [
          {
            "fileData": {
              "mimeType": "application/pdf",
              "fileUri": "https://pdfobject.com/pdf/sample.pdf"
            }
          },
          {
            "text": "Extract key information from pdf file"
          }
        ]
      }
    ],
    generationConfig: {
      thinkingConfig: {
        includeThoughts: true,
        thinkingBudget: 1000
      }
    }
  })
});

const data = await response.json();
console.log(data);`;

  const goExample = `package main

import (
\t"fmt"
\t"io"
\t"net/http"
\t"strings"
)

func main() {
\turl := "https://api.suanliwadi.com/v1beta/models/${model}:generateContent"

\tpayload := strings.NewReader(\`{
\t\t"contents": [{"role": "user", "parts": [{"fileData": {"mimeType": "application/pdf", "fileUri": "https://pdfobject.com/pdf/sample.pdf"}}, {"text": "Extract key information from pdf file"}]}],
\t\t"generationConfig": {"thinkingConfig": {"includeThoughts": true, "thinkingBudget": 1000}}
\t}\`)

\treq, _ := http.NewRequest("POST", url, payload)

\treq.Header.Add("Authorization", "Bearer <YOUR_API_KEY>")
\treq.Header.Add("Content-Type", "application/json")

\tres, _ := http.DefaultClient.Do(req)
\tdefer res.Body.Close()

\tbody, _ := io.ReadAll(res.Body)
\tfmt.Println(string(body))
}`;

  const javaExample = `import java.net.http.*;
import java.net.URI;

HttpClient client = HttpClient.newHttpClient();

String body = """
{
  "contents": [
    {
      "role": "user",
      "parts": [
        {"fileData": {"mimeType": "application/pdf", "fileUri": "https://pdfobject.com/pdf/sample.pdf"}},
        {"text": "Extract key information from pdf file"}
      ]
    }
  ],
  "generationConfig": {
    "thinkingConfig": {
      "includeThoughts": true,
      "thinkingBudget": 1000
    }
  }
}
""";

HttpRequest request = HttpRequest.newBuilder()
    .uri(URI.create("https://api.suanliwadi.com/v1beta/models/${model}:generateContent"))
    .header("Authorization", "Bearer <YOUR_API_KEY>")
    .header("Content-Type", "application/json")
    .POST(HttpRequest.BodyPublishers.ofString(body))
    .build();

HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());`;

  const phpExample = `<?php

$curl = curl_init();

$payload = json_encode([
    'contents' => [
        [
            'role' => 'user',
            'parts' => [
                ['fileData' => ['mimeType' => 'application/pdf', 'fileUri' => 'https://pdfobject.com/pdf/sample.pdf']],
                ['text' => 'Extract key information from pdf file']
            ]
        ]
    ],
    'generationConfig' => [
        'thinkingConfig' => [
            'includeThoughts' => true,
            'thinkingBudget' => 1000
        ]
    ]
]);

curl_setopt_array($curl, [
    CURLOPT_URL => "https://api.suanliwadi.com/v1beta/models/${model}:generateContent",
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_CUSTOMREQUEST => "POST",
    CURLOPT_POSTFIELDS => $payload,
    CURLOPT_HTTPHEADER => [
        "Authorization: Bearer <YOUR_API_KEY>",
        "Content-Type: application/json",
    ],
]);

$response = curl_exec($curl);
curl_close($curl);

echo $response;`;

  const csharpExample = `using System.Net.Http;
using System.Text;

var client = new HttpClient();

var payload = @"{
    ""contents"": [
        {
            ""role"": ""user"",
            ""parts"": [
                {""fileData"": {""mimeType"": ""application/pdf"", ""fileUri"": ""https://pdfobject.com/pdf/sample.pdf""}},
                {""text"": ""Extract key information from pdf file""}
            ]
        }
    ],
    ""generationConfig"": {
        ""thinkingConfig"": {
            ""includeThoughts"": true,
            ""thinkingBudget"": 1000
        }
    }
}";

var request = new HttpRequestMessage(HttpMethod.Post, "https://api.suanliwadi.com/v1beta/models/${model}:generateContent");
request.Headers.Add("Authorization", "Bearer <YOUR_API_KEY>");
request.Content = new StringContent(payload, Encoding.UTF8, "application/json");

var response = await client.SendAsync(request);
var content = await response.Content.ReadAsStringAsync();
Console.WriteLine(content);`;

  return (
    <>
      <h2>Request Examples</h2>

      <CodeGroup>
        <CodeBlock language="shellscript" filename="cURL">
          {curlExample}
        </CodeBlock>
        <CodeBlock language="python" filename="Python">
          {pythonExample}
        </CodeBlock>
        <CodeBlock language="javascript" filename="JavaScript">
          {jsExample}
        </CodeBlock>
        <CodeBlock language="go" filename="Go">
          {goExample}
        </CodeBlock>
        <CodeBlock language="java" filename="Java">
          {javaExample}
        </CodeBlock>
        <CodeBlock language="php" filename="PHP">
          {phpExample}
        </CodeBlock>
        <CodeBlock language="csharp" filename="C#">
          {csharpExample}
        </CodeBlock>
      </CodeGroup>
    </>
  );
}