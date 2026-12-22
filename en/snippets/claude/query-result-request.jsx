export const QueryResultRequest = () => {
  const curlExample = `curl --request GET \\
  --url https://api.suanliwadi.com/v1/tasks/{task_id} \\
  --header 'Authorization: Bearer <YOUR_API_KEY>'`;

  const pythonExample = `import requests

task_id = "f8b30625-e38d-4950-8e13-76b72cfcb965"
url = f"https://api.suanliwadi.com/v1/tasks/{task_id}"

headers = {
    "Authorization": "Bearer <YOUR_API_KEY>"
}

response = requests.get(url, headers=headers)

print(response.json())`;

  const jsExample = `const taskId = 'f8b30625-e38d-4950-8e13-76b72cfcb965';

const options = {
  method: 'GET',
  headers: {
    'Authorization': 'Bearer <YOUR_API_KEY>'
  }
};

fetch(\`https://api.suanliwadi.com/v1/tasks/\${taskId}\`, options)
  .then(res => res.json())
  .then(res => console.log(res))
  .catch(err => console.error(err));`;

  const goExample = `package main

import (
\t"fmt"
\t"net/http"
\t"io"
)

func main() {
\ttaskId := "f8b30625-e38d-4950-8e13-76b72cfcb965"
\turl := "https://api.suanliwadi.com/v1/tasks/" + taskId

\treq, _ := http.NewRequest("GET", url, nil)

\treq.Header.Add("Authorization", "Bearer <YOUR_API_KEY>")

\tres, _ := http.DefaultClient.Do(req)

\tdefer res.Body.Close()
\tbody, _ := io.ReadAll(res.Body)

\tfmt.Println(string(body))
}`;

  const javaExample = `HttpResponse<String> response = Unirest.get("https://api.suanliwadi.com/v1/tasks/f8b30625-e38d-4950-8e13-76b72cfcb965")
  .header("Authorization", "Bearer <YOUR_API_KEY>")
  .asString();

System.out.println(response.getBody());`;

  const phpExample = `<?php

$taskId = "f8b30625-e38d-4950-8e13-76b72cfcb965";

$curl = curl_init();

curl_setopt_array($curl, [
  CURLOPT_URL => "https://api.suanliwadi.com/v1/tasks/" . $taskId,
  CURLOPT_RETURNTRANSFER => true,
  CURLOPT_ENCODING => "",
  CURLOPT_MAXREDIRS => 10,
  CURLOPT_TIMEOUT => 30,
  CURLOPT_HTTP_VERSION => CURL_HTTP_VERSION_1_1,
  CURLOPT_CUSTOMREQUEST => "GET",
  CURLOPT_HTTPHEADER => [
    "Authorization: Bearer <YOUR_API_KEY>"
  ],
]);

$response = curl_exec($curl);
$err = curl_error($curl);

curl_close($curl);

if ($err) {
  echo "cURL Error #:" . $err;
} else {
  echo $response;
}`;

  const csharpExample = `using RestSharp;

var taskId = "f8b30625-e38d-4950-8e13-76b72cfcb965";
var options = new RestClientOptions($"https://api.suanliwadi.com/v1/tasks/{taskId}");
var client = new RestClient(options);
var request = new RestRequest("");
request.AddHeader("Authorization", "Bearer <YOUR_API_KEY>");
var response = await client.GetAsync(request);

Console.WriteLine("{0}", response.Content);`;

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
};
