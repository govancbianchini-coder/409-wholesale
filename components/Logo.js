// Overbid lockup, same asset as the landing page. `light` = dark lockup for light backgrounds.
export default function Logo({ size = 22, sub, light = false, href, style }) {
  const h = Math.round(size * 1.1);
  const inner = (
    <span className="logo" style={{ display: "inline-flex", alignItems: "center", gap: Math.round(size * 0.5), textDecoration: "none", color: "inherit", ...style }}>
      <img src={light ? "/lockup-light.png" : "/lockup-dark.png"} alt="Overbid" height={h} style={{ display: "block", height: h, width: "auto" }} />
      {sub && <span className="logo-sub">{sub}</span>}
    </span>
  );
  return href ? <a href={href} style={{ textDecoration: "none" }}>{inner}</a> : inner;
}
