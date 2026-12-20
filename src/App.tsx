import { useState } from "react";
import TopBar from "./components/TopBar";
import IconRail from "./components/IconRail";
import LeftPanel, { type LeftTab } from "./components/LeftPanel";
import Canvas from "./components/Canvas";
import QueryEditor from "./components/QueryEditor";
import JsEditor from "./components/JsEditor";
import PropertiesPanel from "./components/PropertiesPanel";
import BottomBar from "./components/BottomBar";
import InertToast from "./components/InertToast";
import { readDeepLink } from "./lib/deepLink";

const initial = readDeepLink();

export default function App() {
  const [tab, setTab] = useState<LeftTab>(initial.tab);
  const [queryOpen, setQueryOpen] = useState(initial.tab === "queries");
  const [tableSelected, setTableSelected] = useState(true);
  // Bumping this remounts the editor body, clearing all local state (JS prompt, canvas size…).
  const [resetKey, setResetKey] = useState(0);

  const changeTab = (t: LeftTab) => {
    setTab(t);
    // Opening the Queries tab shows its only query, like the editor reopens the last one.
    setQueryOpen(t === "queries");
  };

  const openQuery = () => {
    setTab("queries");
    setQueryOpen(true);
  };

  const goToTable = () => {
    setTab("ui");
    setQueryOpen(false);
    setTableSelected(true);
  };

  const resetDemo = () => {
    setTab("ui");
    setQueryOpen(false);
    setTableSelected(true);
    setResetKey((k) => k + 1);
  };

  const showQuery = tab === "queries" && queryOpen;

  return (
    <div className="flex h-full min-w-[1100px] flex-col">
      <TopBar onReset={resetDemo} />
      <div key={resetKey} className="flex min-h-0 flex-1">
        <IconRail />
        <LeftPanel tab={tab} onTabChange={changeTab} queryOpen={queryOpen} onOpenQuery={openQuery} />
        {/* Both editors stay mounted so a generated suggestion survives switching tabs.
            Only the first load follows the URL; Reset demo starts clean. */}
        <JsEditor
          visible={tab === "js"}
          initialExample={resetKey === 0 ? initial.example : undefined}
          autoRun={resetKey === 0 && initial.run}
        />
        <QueryEditor
          visible={showQuery}
          onClose={() => setQueryOpen(false)}
          onGoToTable={goToTable}
          initialExample={resetKey === 0 ? initial.sqlExample : undefined}
          autoRun={resetKey === 0 && initial.run}
        />
        {tab === "js" || showQuery ? null : (
          <>
            <Canvas tableSelected={tableSelected} onSelectTable={setTableSelected} />
            <PropertiesPanel tableSelected={tableSelected} onOpenQuery={openQuery} />
          </>
        )}
      </div>
      <BottomBar />
      <InertToast />
    </div>
  );
}
