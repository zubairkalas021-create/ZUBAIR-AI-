
export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { message } = req.body || {};

    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    const response = await fetch(
      "https://integrate.api.nvidia.com/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${process.env.NVIDIA_API_KEY}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
        model="..."nvidia/nemotron-3.5-super-vl-120b-a12b",
          messages: [
            {
              role: "system",
              content: "You are Zubair AI, a helpful assistant. Reply in simple English or Hindi."
            },
            {
              role: "user",
              content: message
            }
          ],
          temperature: 0.6,
          max_tokens: 4096
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({
        error: data.detail || data.message || "NVIDIA API error"
      });
    }

    return res.status(200).json({
      reply: data.choices?.[0]?.message?.content || "No reply received."
    });

  } catch (error) {
    return res.status(500).json({
      error: "Something went wrong. Please try again."
    });
  }
}

