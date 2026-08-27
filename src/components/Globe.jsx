function Globe() {
  return (
    <div className="globe" aria-hidden="true">
      <div className="globe-sphere">
        <div className="globe-line globe-line-one" />
        <div className="globe-line globe-line-two" />
        <div className="globe-line globe-line-three" />
        <div className="globe-line globe-line-four" />

        <div className="globe-horizontal globe-horizontal-one" />
        <div className="globe-horizontal globe-horizontal-two" />
        <div className="globe-horizontal globe-horizontal-three" />
      </div>

      <div className="globe-glow" />
    </div>
  );
}

export default Globe;