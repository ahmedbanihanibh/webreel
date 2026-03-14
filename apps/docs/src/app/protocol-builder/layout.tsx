export default function ProtocolBuilderLayout({ children }: { children: React.ReactNode }) {
  // Full-bleed layout: overrides the docs wrapper/sidebar
  return <>{children}</>;
}
