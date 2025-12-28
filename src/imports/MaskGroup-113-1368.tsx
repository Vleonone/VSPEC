import Group2New from "./Group2";

export default function MaskGroup() {
  return (
    <div className="relative size-full flex items-center justify-center" data-name="Mask group">
      <div style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <Group2New />
      </div>
    </div>
  );
}