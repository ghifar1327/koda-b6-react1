import { createRoot } from "react-dom/client";
import Title from "./components/Title";

const el = document.getElementById("root");
const root = createRoot(el);

function Main() {
  return (
<div style={{height: "100vh", display: "flex", justifyContent: "center", alignItems: "center"}}>
    <Title />;
</div>
  ) 
}
root.render(<Main />);
