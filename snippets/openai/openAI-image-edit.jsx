export const OpenAIImageEdit = ({model}) => {
    const curlExample = `curl --location 'https://api.suanliwadi.com/v1/images/edits' \\
--header 'Authorization: Bearer <YOUR_API_KEY>' \\
--form 'model="${model}"' \\
--form 'image[]=@"/path/to/file"' \\
--form 'prompt="put a red hat on the role's head"'`

    const pythonExample = `import requests

url = "https://api.suanliwadi.com/v1/images/edits"

with open("/path/to/file", "rb") as image_file:
    files = {"image[]": image_file}
    data = {
        "model": "${model}",
        "prompt": "put a red hat on the role's head",
    }
    headers = {"Authorization": "Bearer <YOUR_API_KEY>"}
    response = requests.post(url, headers=headers, files=files, data=data)

print(response.json())`

    const jsExample = `const fs = require("fs");

const form = new FormData();
form.append("model", "${model}");
form.append("image[]", fs.createReadStream("/path/to/file"));
form.append("prompt", "put a red hat on the role's head");

const response = await fetch("https://api.suanliwadi.com/v1/images/edits", {
  method: "POST",
  headers: {
    Authorization: "Bearer <YOUR_API_KEY>",
    ...form.getHeaders(),
  },
  body: form,
});

const data = await response.json();
console.log(data);`

    const goExample = `package main

import (
\t"bytes"
\t"fmt"
\t"io"
\t"mime/multipart"
\t"net/http"
\t"os"
\t"path/filepath"
)

func main() {
\tvar buf bytes.Buffer
\twriter := multipart.NewWriter(&buf)

\twriter.WriteField("model", "${model}")
\twriter.WriteField("prompt", "put a red hat on the role's head")

\tfile, _ := os.Open("/path/to/file")
\tdefer file.Close()
\tpart, _ := writer.CreateFormFile("image[]", filepath.Base("/path/to/file"))
\tio.Copy(part, file)
\twriter.Close()

\treq, _ := http.NewRequest("POST", "https://api.suanliwadi.com/v1/images/edits", &buf)
\treq.Header.Set("Authorization", "Bearer <YOUR_API_KEY>")
\treq.Header.Set("Content-Type", writer.FormDataContentType())

\tres, _ := http.DefaultClient.Do(req)
\tdefer res.Body.Close()
\tbody, _ := io.ReadAll(res.Body)
\tfmt.Println(string(body))
}`

    const javaExample = `import okhttp3.*;
import java.io.*;

OkHttpClient client = new OkHttpClient();

RequestBody body = new MultipartBody.Builder()
    .setType(MultipartBody.FORM)
    .addFormDataPart("model", "${model}")
    .addFormDataPart("prompt", "put a red hat on the role's head")
    .addFormDataPart("image[]", "image.png",
        RequestBody.create(new File("/path/to/file"), MediaType.parse("image/png")))
    .build();

Request request = new Request.Builder()
    .url("https://api.suanliwadi.com/v1/images/edits")
    .header("Authorization", "Bearer <YOUR_API_KEY>")
    .post(body)
    .build();

try (Response response = client.newCall(request).execute()) {
    System.out.println(response.body().string());
}`

    const phpExample = `<?php

$curl = curl_init();

curl_setopt_array($curl, [
    CURLOPT_URL => "https://api.suanliwadi.com/v1/images/edits",
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_CUSTOMREQUEST => "POST",
    CURLOPT_POSTFIELDS => [
        "model" => "${model}",
        "prompt" => "put a red hat on the role's head",
        "image[]" => new CURLFile("/path/to/file"),
    ],
    CURLOPT_HTTPHEADER => [
        "Authorization: Bearer <YOUR_API_KEY>",
    ],
]);

$response = curl_exec($curl);
curl_close($curl);

echo $response;`

    const csharpExample = `using System.Net.Http;

var client = new HttpClient();
client.DefaultRequestHeaders.Add("Authorization", "Bearer <YOUR_API_KEY>");

var form = new MultipartFormDataContent();
form.Add(new StringContent("${model}"), "model");
form.Add(new StringContent("put a red hat on the role's head"), "prompt");

var fileBytes = await File.ReadAllBytesAsync("/path/to/file");
form.Add(new ByteArrayContent(fileBytes), "image[]", "file");

var response = await client.PostAsync("https://api.suanliwadi.com/v1/images/edits", form);
var content = await response.Content.ReadAsStringAsync();
Console.WriteLine(content);`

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
    )
}
