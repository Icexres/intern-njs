"use client";

import {
  useState,
  createContext,
  useContext,
} from "react";

const TabsContext = createContext();

function Tabs({ children }) {
  const [activeTab, setActiveTab] = useState("profile");

  return (
    <TabsContext.Provider
      value={{
        activeTab,
        setActiveTab,
      }}
    >
      {children}
    </TabsContext.Provider>
  );
}

function TabButton({ children, tab }) {
  const { setActiveTab } = useContext(TabsContext);

  return (
    <button onClick={() => setActiveTab(tab)}>
      {children}
    </button>
  );
}
function TabPanel({ children, tab }) {
  const { activeTab } = useContext(TabsContext);

  if (activeTab !== tab) {
    return null;
  }

  return <div>{children}</div>;
}
export default function Page() {
  return (
    <main>
      <h1>Compound Components</h1>

      <Tabs>
        <TabButton tab="profile">
          Profile
        </TabButton>

        <TabButton tab="settings">
          Settings
        </TabButton>

        <TabPanel tab="profile">
          <p>This is the profile content.</p>
        </TabPanel>

        <TabPanel tab="settings">
          <p>This is the settings content.</p>
        </TabPanel>
      </Tabs>
    </main>
  );
}