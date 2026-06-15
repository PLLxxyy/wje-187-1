import { useState } from 'react';
import { rescueStations } from '../data/rescueStations';

export function RescueStationPanel() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="rescue-panel">
      <h3>救援基站</h3>
      {rescueStations.map((station) => (
        <div
          className="rescue-item"
          key={station.id}
          onClick={() => toggleExpand(station.id)}
        >
          <div className="rescue-header">
            <div>
              <div className="rescue-name">{station.name}</div>
              <div className="rescue-info" style={{ fontSize: 11, marginTop: 2 }}>
                海拔 {station.altitude}m · {station.staff}人值守
              </div>
            </div>
            <div className="rescue-status">
              <span className={`rescue-badge ${station.status}`}>
                {station.statusText}
              </span>
            </div>
          </div>
          {expandedId === station.id && (
            <div className="rescue-detail">
              <div className="detail-label">急救装备</div>
              <div className="equipment-list">
                {station.equipment.map((eq, idx) => (
                  <span key={idx} className="equipment-tag">
                    {eq}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
