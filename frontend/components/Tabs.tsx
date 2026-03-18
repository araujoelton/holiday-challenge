export interface TabDefinition {
  id: string;
  label: string;
}

interface TabsProps {
  tabs: TabDefinition[];
  activeTabId: string;
  onTabChange: (tabId: string) => void;
}

export const Tabs = ({ tabs, activeTabId, onTabChange }: TabsProps) => (
  <div role="tablist" aria-label="Holiday sections" className="border-b border-[#d9dde5]">
    <div className="flex flex-wrap gap-3">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          type="button"
          role="tab"
          aria-selected={tab.id === activeTabId}
          aria-controls={`panel-${tab.id}`}
          id={`tab-${tab.id}`}
          className={`border-b-4 px-4 py-3 text-sm font-semibold transition ${
            tab.id === activeTabId
              ? "border-[#1f2db8] text-[#10172e]"
              : "border-transparent text-[#98a2b3] hover:text-[#51607a]"
          }`}
          onClick={() => onTabChange(tab.id)}
        >
          {tab.label}
        </button>
      ))}
    </div>
  </div>
);
