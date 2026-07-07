import axios from "axios";

const webhookUrl = import.meta.env.VITE_N8N_WEBHOOK;

export const sendMessage = async (question) => {
  try {
    console.log("Question:", question);
    console.log("Webhook:", webhookUrl);

    const response = await axios.post(
      webhookUrl,
      {
        question,
      },
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    console.log("========== N8N RESPONSE ==========");
    console.log(response);
    console.log("Status:", response.status);
    console.log("Headers:", response.headers);
    console.log("Data:", response.data);
    console.log("==================================");

    return {
      answer:
        response.data.answer ||
        response.data.output ||
        JSON.stringify(response.data),
      citations: [],
    };
  } catch (err) {
    console.error("========== AXIOS ERROR ==========");
    console.error(err);

    if (err.response) {
      console.log("Status:", err.response.status);
      console.log("Data:", err.response.data);
      console.log("Headers:", err.response.headers);
    }

    console.log("================================");

    return {
      answer: "Unable to contact the AI assistant.",
      citations: [],
    };
  }
};