export default function Ornament({ children = '❦' }) {
  return (
    <div className="ornament" aria-hidden="true">
      <span />
      <b>{children}</b>
      <span />
    </div>
  );
}
