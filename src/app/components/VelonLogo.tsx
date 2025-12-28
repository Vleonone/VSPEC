// import velonLogoImage from 'figma:asset/7517a0d32b2a71f527b05da3002566ec1a73a349.png';
const velonLogoImage = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"%3E%3Crect fill="%23F0F0F0" width="100" height="100"/%3E%3Ctext x="50%25" y="50%25" text-anchor="middle" dy=".3em" fill="%236B6B6B" font-family="sans-serif" font-size="14"%3EVelon%3C/text%3E%3C/svg%3E';

interface VelonLogoProps {
  width?: string;
  height?: string;
}

export default function VelonLogo({ 
  width = '100%', 
  height = '100%' 
}: VelonLogoProps) {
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
      <img 
        src={velonLogoImage}
        alt="Velon Logo"
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'contain',
          filter: 'grayscale(100%) opacity(0.7)'
        }}
      />
    </div>
  );
}