import config from "config";
import Twilio from "twilio";

// Twilio credentials from config
const { SID, TOKEN, NUMBER } = config.get("TWILIO");

const client = new Twilio(SID, TOKEN);

export default async function sendSMS(smsData) {
  if (!config.get("SEND_SMS")) {
    console.log("SMS sending is disabled.");
    return;
  }

  try {
    await client.messages.create({
      body: smsData.body,
      to: smsData.phonenumber,
      from: NUMBER,
    });
    console.log("SMS sent successfully!");
  } catch (error) {
    console.error("Twilio error:", error);
  }
}
