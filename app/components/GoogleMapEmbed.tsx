import React from 'react';

interface GoogleMapEmbedProps {
  width?: string;
  height?: string;
  className?: string;
}

export const GoogleMapEmbed: React.FC<GoogleMapEmbedProps> = ({
  height = '450',
  className = '',
}) => {
  return (
    <div className={`overflow-hidden ${className}`}>
      <iframe
        title="Google Maps - Av. Jequitaia, 104"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.181847975879!2d-38.50641918830704!3d-12.960212759529798!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x716052187ad870d%3A0x90f32d862f220efe!2sAv.%20Jequitaia%2C%20104%20-%20%C3%81gua%20de%20Meninos%2C%20Salvador%20-%20BA%2C%2040015-035!5e0!3m2!1spt-BR!2sbr!4v1749465083622!5m2!1spt-BR!2sbr"
        width="100%"
        height={height}
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  );
};

export default GoogleMapEmbed;

