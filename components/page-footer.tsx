import { northquest } from "@/lib/config";

export function PageFooter() {
  return (
    <footer className="page-footer">
      <p>By <a href={northquest.appUrl}>Northquest</a> · Save what you make</p>
      <p>Money figures are estimates. Results depend on you, your location and the market. Not financial advice.</p>
    </footer>
  );
}
