import { PageLayout } from "@/layouts";
import { useApp } from "@/contexts";

const Dashboard = () => {
  const { selectedAIProvider, selectedSttProvider, allAiProviders, allSttProviders } =
    useApp();

  const aiProvider = allAiProviders.find(
    (p) => p.id === selectedAIProvider.provider
  );
  const sttProvider = allSttProviders.find(
    (p) => p.id === selectedSttProvider.provider
  );

  return (
    <PageLayout
      title="Dashboard"
      description="Configure AI and speech providers in Dev Space. Keys stay on this machine."
    >
      <div className="space-y-4">
        <div className="rounded-xl border p-4">
          <p className="text-sm font-medium">Chat provider</p>
          <p className="text-sm text-muted-foreground mt-1">
            {aiProvider?.id || selectedAIProvider.provider || "Not configured"}
          </p>
        </div>
        <div className="rounded-xl border p-4">
          <p className="text-sm font-medium">Speech provider</p>
          <p className="text-sm text-muted-foreground mt-1">
            {sttProvider?.id || selectedSttProvider.provider || "Not configured"}
          </p>
        </div>
      </div>
    </PageLayout>
  );
};

export default Dashboard;
