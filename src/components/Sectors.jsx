import { sectors } from '../data/profile.jsx';

export default function Sectors() {
  return (
    <div className="sectors" aria-label="Sectors of experience">
      <div className="container sectors-inner">
        {sectors.map((sector) => (
          <span key={sector}>{sector}</span>
        ))}
      </div>
    </div>
  );
}
