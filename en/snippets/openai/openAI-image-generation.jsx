export const OpenAIImageGeneration = ({ model }) => {
    const curlExample = `curl --location 'https://api.suanliwadi.com/sp/v1/images/generations' \\
--header 'Authorization: Bearer <YOUR_API_KEY>' \\
--header 'Content-Type: application/json' \\
--header 'Idempotency-Key: img-20260922-001' \\
--data '{
  "model": "${model}",
  "prompt": "a red fox in a snowy forest, cinematic light",
  "n": 1,
  "size": "1024x1024"
}'`

    const pythonExample = `import uuid
import requests

api_key = "<YOUR_API_KEY>"
base_url = "https://api.suanliwadi.com"

create_response = requests.post(
    f"{base_url}/sp/v1/images/generations",
    headers={
        "Authorization": f"Bearer {api_key}",
        "Content-Type": "application/json",
        "Idempotency-Key": f"img-{uuid.uuid4()}",
    },
    json={
        "model": "${model}",
        "prompt": "a red fox in a snowy forest, cinematic light",
        "n": 1,
        "size": "1024x1024",
    },
)
create_response.raise_for_status()
print(create_response.json())`

    const jsExample = `const { randomUUID } = require("node:crypto");

const apiKey = "<YOUR_API_KEY>";
const baseUrl = "https://api.suanliwadi.com";

async function main() {
  const createResponse = await fetch(\`\${baseUrl}/sp/v1/images/generations\`, {
    method: "POST",
    headers: {
      Authorization: \`Bearer \${apiKey}\`,
      "Content-Type": "application/json",
      "Idempotency-Key": \`img-\${randomUUID()}\`,
    },
    body: JSON.stringify({
      model: "${model}",
      prompt: "a red fox in a snowy forest, cinematic light",
      n: 1,
      size: "1024x1024",
    }),
  });

  console.log(await createResponse.json());
}

main().catch(console.error);`

    const goExample = `package main

import (
\t"bytes"
\t"encoding/json"
\t"fmt"
\t"io"
\t"net/http"
)

func main() {
\tapiKey := "<YOUR_API_KEY>"
\tbaseURL := "https://api.suanliwadi.com"

\tbody, _ := json.Marshal(map[string]any{
\t\t"model":  "${model}",
\t\t"prompt": "a red fox in a snowy forest, cinematic light",
\t\t"n":      1,
\t\t"size":   "1024x1024",
\t})

\treq, _ := http.NewRequest("POST", baseURL+"/sp/v1/images/generations", bytes.NewReader(body))
\treq.Header.Set("Authorization", "Bearer "+apiKey)
\treq.Header.Set("Content-Type", "application/json")
\treq.Header.Set("Idempotency-Key", "img-20260922-001")

\tres, _ := http.DefaultClient.Do(req)
\tdefer res.Body.Close()
\tcreateBody, _ := io.ReadAll(res.Body)

\tvar task map[string]any
\tjson.Unmarshal(createBody, &task)

\tresult, _ := json.MarshalIndent(task, "", "  ")
\tfmt.Println(string(result))
}`

    const javaExample = `import okhttp3.*;

OkHttpClient client = new OkHttpClient();
String apiKey = "<YOUR_API_KEY>";
String baseUrl = "https://api.suanliwadi.com";

RequestBody body = RequestBody.create("""
{
  "model": "${model}",
  "prompt": "a red fox in a snowy forest, cinematic light",
  "n": 1,
  "size": "1024x1024"
}
""", MediaType.parse("application/json"));

Request createRequest = new Request.Builder()
    .url(baseUrl + "/sp/v1/images/generations")
    .header("Authorization", "Bearer " + apiKey)
    .header("Content-Type", "application/json")
    .header("Idempotency-Key", "img-20260922-001")
    .post(body)
    .build();

try (Response response = client.newCall(createRequest).execute()) {
    System.out.println(response.body().string());
}`

    const phpExample = `<?php

$apiKey = "<YOUR_API_KEY>";

$curl = curl_init();
curl_setopt_array($curl, [
    CURLOPT_URL => "https://api.suanliwadi.com/sp/v1/images/generations",
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_CUSTOMREQUEST => "POST",
    CURLOPT_POSTFIELDS => json_encode([
        "model" => "${model}",
        "prompt" => "a red fox in a snowy forest, cinematic light",
        "n" => 1,
        "size" => "1024x1024",
    ]),
    CURLOPT_HTTPHEADER => [
        "Authorization: Bearer " . $apiKey,
        "Content-Type: application/json",
        "Idempotency-Key: img-20260922-001",
    ],
]);

$response = curl_exec($curl);
curl_close($curl);

echo $response;`

    const csharpExample = `using System.Net.Http;
using System.Text;

var client = new HttpClient();
client.DefaultRequestHeaders.Add("Authorization", "Bearer <YOUR_API_KEY>");
client.DefaultRequestHeaders.Add("Idempotency-Key", "img-20260922-001");

var json = """
{
  "model": "${model}",
  "prompt": "a red fox in a snowy forest, cinematic light",
  "n": 1,
  "size": "1024x1024"
}
""";

var response = await client.PostAsync(
    "https://api.suanliwadi.com/sp/v1/images/generations",
    new StringContent(json, Encoding.UTF8, "application/json")
);

var content = await response.Content.ReadAsStringAsync();
Console.WriteLine(content);`

    const imageToImageCurlExample = `curl --location 'https://api.suanliwadi.com/sp/v1/images/generations' \\
--header 'Authorization: Bearer <YOUR_API_KEY>' \\
--header 'Content-Type: application/json' \\
--header 'Idempotency-Key: img-20260922-002' \\
--data '{
  "model": "${model}",
  "prompt": "Replace the background with snowy mountains while keeping the person unchanged",
  "image_urls": ["https://cdn.example.com/input.png"],
  "mask_url": "https://cdn.example.com/mask.png",
  "n": 1,
  "size": "1024x1024",
  "quality": "high",
  "input_fidelity": "high"
}'`

    const imageToImagePythonExample = `import uuid
import requests

api_key = "<YOUR_API_KEY>"
base_url = "https://api.suanliwadi.com"

create_response = requests.post(
    f"{base_url}/sp/v1/images/generations",
    headers={
        "Authorization": f"Bearer {api_key}",
        "Content-Type": "application/json",
        "Idempotency-Key": f"img-{uuid.uuid4()}",
    },
    json={
        "model": "${model}",
        "prompt": "Replace the background with snowy mountains while keeping the person unchanged",
        "image_urls": ["https://cdn.example.com/input.png"],
        "mask_url": "https://cdn.example.com/mask.png",
        "n": 1,
        "size": "1024x1024",
        "quality": "high",
        "input_fidelity": "high",
    },
)
create_response.raise_for_status()
print(create_response.json())`

    const imageToImageJsExample = `const { randomUUID } = require("node:crypto");

const apiKey = "<YOUR_API_KEY>";
const baseUrl = "https://api.suanliwadi.com";

async function main() {
  const createResponse = await fetch(\`\${baseUrl}/sp/v1/images/generations\`, {
    method: "POST",
    headers: {
      Authorization: \`Bearer \${apiKey}\`,
      "Content-Type": "application/json",
      "Idempotency-Key": \`img-\${randomUUID()}\`,
    },
    body: JSON.stringify({
      model: "${model}",
      prompt: "Replace the background with snowy mountains while keeping the person unchanged",
      image_urls: ["https://cdn.example.com/input.png"],
      mask_url: "https://cdn.example.com/mask.png",
      n: 1,
      size: "1024x1024",
      quality: "high",
      input_fidelity: "high",
    }),
  });

  console.log(await createResponse.json());
}

main().catch(console.error);`

    const imageToImageGoExample = `package main

import (
\t"bytes"
\t"encoding/json"
\t"fmt"
\t"io"
\t"net/http"
)

func main() {
\tapiKey := "<YOUR_API_KEY>"
\tbaseURL := "https://api.suanliwadi.com"

\tbody, _ := json.Marshal(map[string]any{
\t\t"model":          "${model}",
\t\t"prompt":         "Replace the background with snowy mountains while keeping the person unchanged",
\t\t"image_urls":     []string{"https://cdn.example.com/input.png"},
\t\t"mask_url":       "https://cdn.example.com/mask.png",
\t\t"n":              1,
\t\t"size":           "1024x1024",
\t\t"quality":        "high",
\t\t"input_fidelity": "high",
\t})

\treq, _ := http.NewRequest("POST", baseURL+"/sp/v1/images/generations", bytes.NewReader(body))
\treq.Header.Set("Authorization", "Bearer "+apiKey)
\treq.Header.Set("Content-Type", "application/json")
\treq.Header.Set("Idempotency-Key", "img-20260922-002")

\tres, _ := http.DefaultClient.Do(req)
\tdefer res.Body.Close()
\tcreateBody, _ := io.ReadAll(res.Body)

\tvar task map[string]any
\tjson.Unmarshal(createBody, &task)

\tresult, _ := json.MarshalIndent(task, "", "  ")
\tfmt.Println(string(result))
}`

    const imageToImageJavaExample = `import okhttp3.*;

OkHttpClient client = new OkHttpClient();
String apiKey = "<YOUR_API_KEY>";
String baseUrl = "https://api.suanliwadi.com";

RequestBody body = RequestBody.create("""
{
  "model": "${model}",
  "prompt": "Replace the background with snowy mountains while keeping the person unchanged",
  "image_urls": ["https://cdn.example.com/input.png"],
  "mask_url": "https://cdn.example.com/mask.png",
  "n": 1,
  "size": "1024x1024",
  "quality": "high",
  "input_fidelity": "high"
}
""", MediaType.parse("application/json"));

Request createRequest = new Request.Builder()
    .url(baseUrl + "/sp/v1/images/generations")
    .header("Authorization", "Bearer " + apiKey)
    .header("Content-Type", "application/json")
    .header("Idempotency-Key", "img-20260922-002")
    .post(body)
    .build();

try (Response response = client.newCall(createRequest).execute()) {
    System.out.println(response.body().string());
}`

    const imageToImagePhpExample = `<?php

$apiKey = "<YOUR_API_KEY>";

$curl = curl_init();
curl_setopt_array($curl, [
    CURLOPT_URL => "https://api.suanliwadi.com/sp/v1/images/generations",
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_CUSTOMREQUEST => "POST",
    CURLOPT_POSTFIELDS => json_encode([
        "model" => "${model}",
        "prompt" => "Replace the background with snowy mountains while keeping the person unchanged",
        "image_urls" => ["https://cdn.example.com/input.png"],
        "mask_url" => "https://cdn.example.com/mask.png",
        "n" => 1,
        "size" => "1024x1024",
        "quality" => "high",
        "input_fidelity" => "high",
    ]),
    CURLOPT_HTTPHEADER => [
        "Authorization: Bearer " . $apiKey,
        "Content-Type: application/json",
        "Idempotency-Key: img-20260922-002",
    ],
]);

$response = curl_exec($curl);
curl_close($curl);

echo $response;`

    const imageToImageCsharpExample = `using System.Net.Http;
using System.Text;

var client = new HttpClient();
client.DefaultRequestHeaders.Add("Authorization", "Bearer <YOUR_API_KEY>");
client.DefaultRequestHeaders.Add("Idempotency-Key", "img-20260922-002");

var json = """
{
  "model": "${model}",
  "prompt": "Replace the background with snowy mountains while keeping the person unchanged",
  "image_urls": ["https://cdn.example.com/input.png"],
  "mask_url": "https://cdn.example.com/mask.png",
  "n": 1,
  "size": "1024x1024",
  "quality": "high",
  "input_fidelity": "high"
}
""";

var response = await client.PostAsync(
    "https://api.suanliwadi.com/sp/v1/images/generations",
    new StringContent(json, Encoding.UTF8, "application/json")
);

var content = await response.Content.ReadAsStringAsync();
Console.WriteLine(content);`

    return (
        <>
            <h2>Request Examples</h2>

            <h3>Text to image</h3>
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

            <h3>Image to image</h3>
            <CodeGroup>
                <CodeBlock language="shellscript" filename="cURL">
                    {imageToImageCurlExample}
                </CodeBlock>
                <CodeBlock language="python" filename="Python">
                    {imageToImagePythonExample}
                </CodeBlock>
                <CodeBlock language="javascript" filename="JavaScript">
                    {imageToImageJsExample}
                </CodeBlock>
                <CodeBlock language="go" filename="Go">
                    {imageToImageGoExample}
                </CodeBlock>
                <CodeBlock language="java" filename="Java">
                    {imageToImageJavaExample}
                </CodeBlock>
                <CodeBlock language="php" filename="PHP">
                    {imageToImagePhpExample}
                </CodeBlock>
                <CodeBlock language="csharp" filename="C#">
                    {imageToImageCsharpExample}
                </CodeBlock>
            </CodeGroup>
        </>
    )
}

export const OpenAIImageEdit = OpenAIImageGeneration
