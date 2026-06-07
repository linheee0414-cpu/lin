import { useEffect, useMemo, useState } from "react";
import { seedMemories } from "./data/scents";
import { Archive } from "./pages/Archive";
import { GeneratedCard } from "./pages/GeneratedCard";
import { Home } from "./pages/Home";
import { ScentDetail } from "./pages/ScentDetail";
import { ScentSelection } from "./pages/ScentSelection";
import { SubmitMemory } from "./pages/SubmitMemory";
import type { UserMemory } from "./types";
import { currentPath, navigate } from "./utils/navigation";
import { readLocalMemories, readUserMemories, saveUserMemory } from "./utils/storage";

function App() {
  const [path, setPath] = useState(currentPath());
  const [userMemories, setUserMemories] = useState<UserMemory[]>(readLocalMemories);

  useEffect(() => {
    const syncPath = () => {
      setPath(currentPath());
      window.scrollTo({ top: 0, behavior: "smooth" });
    };
    window.addEventListener("hashchange", syncPath);
    return () => window.removeEventListener("hashchange", syncPath);
  }, []);

  useEffect(() => {
    readUserMemories().then(setUserMemories).catch(() => {
      setUserMemories(readLocalMemories());
    });
  }, []);

  const memories = useMemo(() => [...userMemories, ...seedMemories], [userMemories]);

  async function addMemory(memory: UserMemory) {
    await saveUserMemory(memory);
    setUserMemories((current) => [memory, ...current]);
  }

  const segments = path.split("/").filter(Boolean);
  const route = segments[0] ?? "";

  if (path === "/") return <Home />;
  if (path === "/scents") return <ScentSelection />;
  if (route === "scent" && segments[1]) {
    return <ScentDetail scentId={segments[1]} memories={memories} />;
  }
  if (route === "submit" && segments[1]) {
    return <SubmitMemory scentId={segments[1]} onSubmit={addMemory} />;
  }
  if (route === "card" && segments[1]) {
    return <GeneratedCard memoryId={segments[1]} memories={memories} />;
  }
  if (path === "/archive") return <Archive memories={memories} />;

  navigate("/");
  return null;
}

export default App;
