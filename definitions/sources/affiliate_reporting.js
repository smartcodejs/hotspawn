// Sources in hotspawn-440312.affiliate_reporting
// Written outside Dataform (Cloud Run receiver "thunderpick-postback"); Dataform only reads them.
// TICKET-016 / ClickUp 1amdve2fqmu (2 Dec 2026, DJ)

declare({
  database: "hotspawn-440312",
  schema: "affiliate_reporting",
  name: "thunderpick_postbacks_raw",
  description: "Raw server-to-server postbacks from Thunder Partners (Cellxpert), all brands on affiliate 37047. One row per received request; partitioned by DATE(received_at), clustered by afp, event_type."
});