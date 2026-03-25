import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { useHotelStore } from '../../store/hotelStore';
import { getRoomsForYear } from '../../data/rooms';
import { getPersonById } from '../../data/persons';
import { analytics } from '../../analytics/tracker';
import type { Room } from '../../types';

const FLOORS = [1, 2, 3, 4];

// SVG layout constants
const VIEWBOX_W = 800;
const VIEWBOX_H = 480;
const ROOM_W = 64;
const ROOM_H = 48;
const CORRIDOR_H = 20;
const FLOOR_H = ROOM_H + CORRIDOR_H + 12;
const START_Y = 30;
const LEFT_ROOMS_PER_FLOOR = 5;
const RIGHT_ROOMS_PER_FLOOR = 5;

function getRoomPosition(room: Room): { x: number; y: number } {
  const floor = room.floor;
  const roomNum = parseInt(room.roomId.slice(1)); // e.g. "07" from "107"
  const y = START_Y + (floor - 1) * FLOOR_H;

  if (roomNum <= LEFT_ROOMS_PER_FLOOR) {
    const idx = roomNum - 1;
    const x = 40 + idx * (ROOM_W + 8);
    return { x, y };
  } else {
    const idx = roomNum - LEFT_ROOMS_PER_FLOOR - 1;
    const x = 40 + idx * (ROOM_W + 8);
    return { x, y: y + ROOM_H + CORRIDOR_H };
  }
}

// Simpler flat grid layout: each floor is 2 rows of 5 rooms
function getGridPosition(floor: number, index: number): { x: number; y: number } {
  const row = index < 5 ? 0 : 1;
  const col = index < 5 ? index : index - 5;
  const floorBaseY = START_Y + (floor - 1) * (ROOM_H * 2 + CORRIDOR_H + 20);
  const x = 40 + col * (ROOM_W + 10);
  const y = floorBaseY + row * (ROOM_H + CORRIDOR_H);
  return { x, y };
}

interface TooltipState {
  roomId: string;
  x: number;
  y: number;
  personName?: string;
}

export default function FloorPlan() {
  const { selectedYear, activeFloor, selectedRoomId, setSelectedRoom, setSelectedPerson, setActiveFloor } =
    useHotelStore();
  const [tooltip, setTooltip] = useState<TooltipState | null>(null);

  const allRooms = getRoomsForYear(selectedYear);
  const floorRooms = allRooms.filter((r) => r.floor === activeFloor);

  const handleRoomClick = (room: Room) => {
    setSelectedRoom(room.roomId);
    if (room.personId) {
      setSelectedPerson(room.personId);
      const person = getPersonById(room.personId);
      analytics.roomClicked(room.roomId, person?.name, selectedYear);
      analytics.personCardOpened(person?.name ?? '');
    } else {
      setSelectedPerson(null);
      analytics.roomClicked(room.roomId, undefined, selectedYear);
    }
  };

  const handleMouseEnter = (room: Room, x: number, y: number) => {
    const person = room.personId ? getPersonById(room.personId) : undefined;
    setTooltip({ roomId: room.roomId, x, y, personName: person?.name });
  };

  const handleMouseLeave = () => setTooltip(null);

  // rooms per floor: up to 10 rooms, displayed as 1 row
  const roomsInFloor = floorRooms.length;
  const cols = Math.min(roomsInFloor, 10);
  const totalW = cols * (ROOM_W + 10) + 80;

  return (
    <div className="flex flex-col h-full">
      {/* Floor selector */}
      <div className="flex items-center gap-2 px-4 py-3 border-b border-sepia-200">
        <span className="font-mono text-xs text-sepia-600 uppercase tracking-widest mr-2">Kat</span>
        {FLOORS.map((f) => (
          <button
            key={f}
            onClick={() => setActiveFloor(f)}
            className={`
              px-4 py-1.5 font-mono text-sm border transition-all duration-200
              ${activeFloor === f
                ? 'bg-dark text-gold border-dark'
                : 'bg-transparent text-sepia-600 border-sepia-300 hover:border-sepia-600 hover:text-sepia-900'}
            `}
          >
            {f}. Kat
          </button>
        ))}
        <div className="ml-auto flex items-center gap-3 text-xs font-body text-sepia-500">
          <span className="flex items-center gap-1">
            <span className="inline-block w-3 h-3 rounded-sm bg-sepia-100 border border-sepia-300" />
            Boş
          </span>
          <span className="flex items-center gap-1">
            <span className="inline-block w-3 h-3 rounded-sm bg-sepia-200 border border-sepia-400" />
            Dolu
          </span>
          <span className="flex items-center gap-1">
            <span className="inline-block w-3 h-3 rounded-sm gold-pulse" style={{ backgroundColor: 'var(--color-gold)' }} />
            Tarihi Konuk
          </span>
        </div>
      </div>

      {/* SVG Floor Plan */}
      <div className="flex-1 relative overflow-hidden flex items-center justify-center bg-sepia-50/50">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${activeFloor}-${selectedYear}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="w-full h-full flex items-center justify-center p-4"
          >
            <svg
              viewBox={`0 0 ${VIEWBOX_W} ${VIEWBOX_H}`}
              width="100%"
              preserveAspectRatio="xMidYMid meet"
              style={{ maxHeight: '100%', fontFamily: 'var(--font-mono)' }}
            >
              {/* Hotel building outline */}
              <rect
                x="20" y="10"
                width={VIEWBOX_W - 40} height={VIEWBOX_H - 20}
                fill="none"
                stroke="var(--color-sepia-300, #D4B878)"
                strokeWidth="1.5"
                strokeDasharray="6 3"
                rx="4"
              />

              {/* Floor label */}
              <text
                x={VIEWBOX_W / 2}
                y="24"
                textAnchor="middle"
                fontSize="11"
                fill="var(--color-sepia-400)"
                letterSpacing="4"
              >
                {activeFloor}. KAT — PERA PALAS
              </text>

              {/* Central corridor */}
              <rect
                x="30" y={VIEWBOX_H / 2 - 10}
                width={VIEWBOX_W - 60} height="20"
                fill="var(--color-sepia-100)"
                stroke="var(--color-sepia-200)"
                strokeWidth="0.5"
              />
              <text
                x={VIEWBOX_W / 2}
                y={VIEWBOX_H / 2 + 4}
                textAnchor="middle"
                fontSize="8"
                fill="var(--color-sepia-400)"
                letterSpacing="3"
              >
                KORIDOR
              </text>

              {/* Top row rooms */}
              {floorRooms.slice(0, 5).map((room, idx) => {
                const x = 40 + idx * (ROOM_W + 14);
                const y = VIEWBOX_H / 2 - 10 - ROOM_H - 8;
                const isSelected = room.roomId === selectedRoomId;
                const person = room.personId ? getPersonById(room.personId) : undefined;
                return (
                  <RoomRect
                    key={room.roomId}
                    room={room}
                    x={x} y={y}
                    w={ROOM_W} h={ROOM_H}
                    isSelected={isSelected}
                    personName={person?.name}
                    personInitials={person?.initials}
                    onClick={() => handleRoomClick(room)}
                    onMouseEnter={() => handleMouseEnter(room, x + ROOM_W / 2, y)}
                    onMouseLeave={handleMouseLeave}
                    delay={idx * 0.05}
                  />
                );
              })}

              {/* Bottom row rooms */}
              {floorRooms.slice(5).map((room, idx) => {
                const x = 40 + idx * (ROOM_W + 14);
                const y = VIEWBOX_H / 2 + 10 + 8;
                const isSelected = room.roomId === selectedRoomId;
                const person = room.personId ? getPersonById(room.personId) : undefined;
                return (
                  <RoomRect
                    key={room.roomId}
                    room={room}
                    x={x} y={y}
                    w={ROOM_W} h={ROOM_H}
                    isSelected={isSelected}
                    personName={person?.name}
                    personInitials={person?.initials}
                    onClick={() => handleRoomClick(room)}
                    onMouseEnter={() => handleMouseEnter(room, x + ROOM_W / 2, y + ROOM_H)}
                    onMouseLeave={handleMouseLeave}
                    delay={(idx + 5) * 0.05}
                  />
                );
              })}

              {/* Tooltip */}
              {tooltip && (
                <RoomTooltip
                  roomId={tooltip.roomId}
                  personName={tooltip.personName}
                  x={tooltip.x}
                  y={tooltip.y}
                />
              )}
            </svg>
          </motion.div>
        </AnimatePresence>

        {/* Empty floor message */}
        {floorRooms.length === 0 && (
          <div className="absolute inset-0 flex items-center justify-center">
            <p className="font-body text-sepia-400 italic">Bu katta veri bulunmuyor.</p>
          </div>
        )}
      </div>
    </div>
  );
}

// ── Individual Room Rectangle ──────────────────────────────────────────────

interface RoomRectProps {
  room: Room;
  x: number; y: number;
  w: number; h: number;
  isSelected: boolean;
  personName?: string;
  personInitials?: string;
  onClick: () => void;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
  delay: number;
}

function RoomRect({
  room, x, y, w, h, isSelected, personName, personInitials,
  onClick, onMouseEnter, onMouseLeave, delay,
}: RoomRectProps) {
  const fill =
    room.state === 'famous'   ? 'var(--color-gold)'        :
    room.state === 'occupied' ? 'var(--color-sepia-200)'   :
                                'var(--color-sepia-100)';

  const stroke =
    room.state === 'famous'   ? '#B8960A' :
    room.state === 'occupied' ? 'var(--color-sepia-400)'   :
                                'var(--color-sepia-200)';

  const strokeW = room.state === 'famous' ? 2 : 1;

  return (
    <motion.g
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: isSelected ? 1.06 : 1 }}
      transition={{ delay, duration: 0.35, type: 'spring', stiffness: 300 }}
      style={{ cursor: 'pointer' }}
      onClick={onClick}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      {/* Selected glow */}
      {isSelected && (
        <rect
          x={x - 3} y={y - 3}
          width={w + 6} height={h + 6}
          rx="4"
          fill="none"
          stroke="var(--color-gold)"
          strokeWidth="2"
          opacity="0.6"
        />
      )}

      {/* Room body */}
      <rect
        x={x} y={y}
        width={w} height={h}
        rx="2"
        fill={fill}
        stroke={stroke}
        strokeWidth={strokeW}
      />

      {/* Room number */}
      <text
        x={x + 4} y={y + 11}
        fontSize="8"
        fill={room.state === 'famous' ? '#2C1810' : 'var(--color-sepia-600)'}
        fontFamily="var(--font-mono)"
        fontWeight="bold"
      >
        {room.roomId}
      </text>

      {/* Famous star */}
      {room.state === 'famous' && (
        <text
          x={x + w - 10} y={y + 11}
          fontSize="9"
          textAnchor="middle"
          fill="#2C1810"
        >
          ★
        </text>
      )}

      {/* Person initials */}
      {personInitials && (
        <text
          x={x + w / 2} y={y + h / 2 + 5}
          fontSize="13"
          textAnchor="middle"
          fill={room.state === 'famous' ? '#2C1810' : 'var(--color-sepia-700, #6B5010)'}
          fontFamily="var(--font-display)"
          fontWeight="600"
        >
          {personInitials}
        </text>
      )}

      {/* Door notch at bottom */}
      <line
        x1={x + w / 2 - 6} y1={y + h}
        x2={x + w / 2 + 6} y2={y + h}
        stroke={stroke}
        strokeWidth="2"
      />
    </motion.g>
  );
}

// ── Tooltip ───────────────────────────────────────────────────────────────

function RoomTooltip({ roomId, personName, x, y }: {
  roomId: string; personName?: string; x: number; y: number;
}) {
  const text = personName ? `${roomId} — ${personName}` : `Oda ${roomId}`;
  const textLen = text.length * 6.5 + 16;

  const tx = Math.min(x - textLen / 2, VIEWBOX_W - textLen - 10);
  const ty = y > 80 ? y - 36 : y + 60;

  return (
    <g pointerEvents="none">
      <rect
        x={tx} y={ty - 14}
        width={textLen} height={22}
        rx="3"
        fill="var(--color-dark)"
        opacity="0.88"
      />
      <text
        x={tx + textLen / 2}
        y={ty + 2}
        textAnchor="middle"
        fontSize="9"
        fill="var(--color-cream)"
        fontFamily="var(--font-mono)"
      >
        {text}
      </text>
    </g>
  );
}
