import { useEffect, useState } from "react";
import { campaignApi } from "../../services/index.js";
import SectionHeading from "../../components/SectionHeading.jsx";
import CampaignCard from "../../components/CampaignCard.jsx";
import Loader from "../../components/Loader.jsx";

export default function Campaigns() {
  const [campaigns, setCampaigns] = useState(null);
  useEffect(() => { campaignApi.list().then((r) => setCampaigns(r.campaigns)).catch(() => setCampaigns([])); }, []);
  if (!campaigns) return <Loader />;
  return (
    <div className="container-x py-16">
      <SectionHeading eyebrow="Active now" title="Campaigns & awareness programs" center
        subtitle="Support a cause that moves you — every contribution adds lift." />
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {campaigns.length === 0 && <p className="col-span-full text-center text-ink-mute">No campaigns yet.</p>}
        {campaigns.map((c) => <CampaignCard key={c._id} campaign={c} />)}
      </div>
    </div>
  );
}
