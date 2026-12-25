/** What the inquiry form collects. */
export type InquiryEntry = {
  name: string;
  email: string;
  phone: string;
  company: string;
  topic: string;
  message: string;
};

/** Discord takes at most 4096 characters per text and 6000 per message. */
const PART = /[\s\S]{1,3800}/gu;

/** Stops a visitor from hiding a link behind other words. */
const plain = (value: string) => value.replace(/\[/g, "\\[");

/** The entry as Discord messages. A very long text continues in a second one, so nothing is cut off. */
export function toDiscordMessages(entry: InquiryEntry, isJob: boolean) {
  const field = (name: string, value: string) => ({
    name,
    value: plain(value.slice(0, 250)) || "-",
    inline: true,
  });
  const parts = plain(entry.message).match(PART) ?? [];
  return parts.map((description, i) => ({
    // Typing @everyone in the form must not notify anyone.
    allowed_mentions: { parse: [] },
    embeds: [
      {
        title: `${isJob ? "Job application" : "Enquiry"}: ${plain(entry.name.slice(0, 150))}${i ? " (continued)" : ""}`,
        color: isJob ? 0x5865f2 : 0x2ecc71,
        description,
        fields: i
          ? []
          : [
              field("Email", entry.email),
              field("Phone", entry.phone),
              field("Company", entry.company),
              field("Topic", entry.topic),
            ],
      },
    ],
  }));
}
