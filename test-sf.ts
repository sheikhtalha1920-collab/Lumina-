async function run() {
  const url = "https://sfapi.pythonanywhere.com/api/v1/chat";
  const apiKey = "sixfinger_4rt7m6l4c2fowp45uim3";
  const response = await fetch(url, {
      method: "POST",
      headers: { "X-API-Key": apiKey, "Content-Type": "application/json" },
      body: JSON.stringify({ message: "Say hi in 50 words.", model: "gpt54-nano", stream: false, max_tokens: 100 })
  });
  console.log(response.status, await response.text());
}
run();
