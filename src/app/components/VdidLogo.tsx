import ClipPathGroup from '../../imports/ClipPathGroup-113-1478';

interface VdidLogoProps {
  width?: string;
  height?: string;
}

export default function VdidLogo({ 
  width = '100%', 
  height = '100%' 
}: VdidLogoProps) {
  return (
    <div 
      style={{
        width,
        height,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}
    >
      <div style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <ClipPathGroup />
      </div>
    </div>
  );
}