export default function CampaignCard({ campaign }) {
  const pct = campaign.goalAmount ? Math.min(100, Math.round((campaign.raisedAmount / campaign.goalAmount) * 100)) : 0;
  return (
    <div className="card">
      <span className="eyebrow">{campaign.category}</span>
      <h3 className="mt-2 font-display text-xl font-bold">{campaign.title}</h3>
      <p className="mt-2 text-sm text-ink-mute dark:text-paper/70">{campaign.description}</p>
      {campaign.goalAmount > 0 && (
        <div className="mt-5">
          <div className="h-2 overflow-hidden rounded-full bg-plume-100 dark:bg-white/10">
            <div className="h-full rounded-full bg-gradient-to-r from-plume-500 to-marigold-400" style={{ width: `${pct}%` }} />
          </div>
          <div className="mt-2 flex justify-between text-xs text-ink-mute dark:text-paper/60">
            <span>₹{(campaign.raisedAmount || 0).toLocaleString("en-IN")} raised</span>
            <span>{pct}% of ₹{(campaign.goalAmount || 0).toLocaleString("en-IN")}</span>
          </div>
        </div>
      )}
    </div>
  );
}
