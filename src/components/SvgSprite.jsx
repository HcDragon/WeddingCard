// Original line art, defined once and reused with <Icon id="..." />.
// Static, trusted markup, kept as raw SVG so the drawings stay exactly as authored.
const SPRITE = `
<defs>
  <pattern id="jaali" width="60" height="60" patternUnits="userSpaceOnUse">
    <path fill="#E8EFE5" fill-rule="evenodd" d="M0 0H60V60H0Z
      M30 3C33 14 50 20 50 36C50 47 41 53 30 53C19 53 10 47 10 36C10 20 27 14 30 3Z
      M0 33C3 44 20 50 20 66C20 77 11 83 0 83C-11 83-20 77-20 66C-20 50-3 44 0 33Z
      M60 33C63 44 80 50 80 66C80 77 71 83 60 83C49 83 40 77 40 66C40 50 57 44 60 33Z
      M0 -27C3 -16 20 -10 20 6C20 17 11 23 0 23C-11 23-20 17-20 6C-20 -10-3 -16 0 -27Z
      M60 -27C63 -16 80 -10 80 6C80 17 71 23 60 23C49 23 40 17 40 6C40 -10 57 -16 60 -27Z"/>
    <g fill="#6E2F42" opacity=".2">
      <use href="#jflower" x="30" y="36"/><use href="#jflower" x="0" y="6"/><use href="#jflower" x="60" y="6"/>
      <use href="#jflower" x="0" y="66"/><use href="#jflower" x="60" y="66"/>
    </g>
  </pattern>
  <g id="jflower">
    <ellipse rx="1.6" ry="5" cy="-5"/><ellipse rx="1.6" ry="5" cy="-5" transform="rotate(60)"/>
    <ellipse rx="1.6" ry="5" cy="-5" transform="rotate(120)"/><ellipse rx="1.6" ry="5" cy="-5" transform="rotate(180)"/>
    <ellipse rx="1.6" ry="5" cy="-5" transform="rotate(240)"/><ellipse rx="1.6" ry="5" cy="-5" transform="rotate(300)"/>
  </g>

  <symbol id="i-diya" viewBox="0 0 64 64">
    <g class="flame"><path d="M32 6C38 18 41 26 32 34C23 26 26 18 32 6Z" fill="#E9B44C"/><path d="M32 16C35 23 35 27 32 31C29 27 29 23 32 16Z" fill="#FFF3C4"/></g>
    <path d="M6 38H58C54 52 44 58 32 58C20 58 10 52 6 38Z" fill="#6E2F42"/>
    <path d="M10 42C18 46 46 46 54 42" stroke="#B8903F" stroke-width="2" fill="none"/>
  </symbol>

  <symbol id="i-dholak" viewBox="0 0 120 90">
    <g fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
      <path d="M8 84L104 10"/><path d="M14 88L108 15" stroke-width="1.4"/>
      <path d="M4 80C0 86 6 92 14 90L18 84Z" fill="currentColor"/>
      <path d="M30 26Q60 16 90 26V66Q60 76 30 66Z" fill="#F6F1E4"/>
      <ellipse cx="30" cy="46" rx="9" ry="20" fill="#F6F1E4"/><ellipse cx="90" cy="46" rx="9" ry="20" fill="#F6F1E4"/>
      <path d="M36 25L46 67L56 22L66 70L76 22L86 67" stroke-width="1.8"/>
      <path d="M30 46H22" /><circle cx="95" cy="20" r="2" fill="currentColor"/>
    </g>
  </symbol>

  <symbol id="i-couple" viewBox="0 0 160 150">
    <g fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="48" cy="34" r="9"/>
      <path d="M36 36Q38 16 50 18Q62 20 62 40L68 74H30Z" />
      <path d="M44 74L30 140H74L60 74" /><path d="M36 112H70M33 126H72" stroke-width="1.4"/>
      <path d="M60 54Q70 60 78 70"/>
      <circle cx="112" cy="36" r="9"/>
      <path d="M101 32Q102 18 113 18Q124 18 124 31Z" fill="currentColor"/>
      <path d="M120 20L128 6M128 6L124 12" />
      <path d="M101 50H123L127 112H97Z"/><path d="M112 50V112" stroke-width="1.4"/>
      <path d="M104 112V142M120 112V142M98 142H108M116 142H126"/>
      <path d="M102 58Q92 62 84 70"/>
      <path d="M70 66Q81 96 92 66" stroke="#B8903F" stroke-width="4" stroke-dasharray="0 6.5"/>
      <path d="M74 66Q81 86 88 66" stroke="#B79BC0" stroke-width="3" stroke-dasharray="0 5"/>
    </g>
  </symbol>

  <symbol id="i-kalash" viewBox="0 0 100 124">
    <g fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
      <path d="M50 46C38 40 26 34 16 38C28 40 38 44 46 50Z" fill="#8FA9A0"/>
      <path d="M50 46C62 40 74 34 84 38C72 40 62 44 54 50Z" fill="#8FA9A0"/>
      <path d="M48 48C42 36 34 28 26 26C32 34 38 42 46 52Z" fill="#8FA9A0"/>
      <path d="M52 48C58 36 66 28 74 26C68 34 62 42 54 52Z" fill="#8FA9A0"/>
      <ellipse cx="50" cy="36" rx="11" ry="14" fill="#B8903F"/>
      <path d="M34 54H66V62H34Z" fill="#F6F1E4"/>
      <path d="M36 62C18 70 16 96 32 108H68C84 96 82 70 64 62Z" fill="#F6F1E4"/>
      <path d="M26 78H74M24 88H76" stroke-width="1.4"/>
      <g fill="currentColor" stroke="none"><circle cx="38" cy="83" r="2"/><circle cx="50" cy="83" r="2"/><circle cx="62" cy="83" r="2"/></g>
      <path d="M30 108H70L74 118H26Z" fill="#B8903F"/>
    </g>
  </symbol>

  <symbol id="i-horn" viewBox="0 0 100 110">
    <g fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
      <path d="M20 102C8 70 16 30 52 18C70 12 84 16 92 22" stroke-width="5"/>
      <path d="M86 10C94 14 98 24 96 34C90 28 84 24 80 22Z" fill="currentColor"/>
      <path d="M14 98L28 104" stroke-width="3"/>
      <path d="M30 56C40 40 56 32 70 30" stroke="#B8903F" stroke-width="1.6" stroke-dasharray="2 5"/>
      <path d="M44 24L40 4L62 10L46 16" fill="#B79BC0" stroke-width="1.8"/>
    </g>
  </symbol>

  <symbol id="i-balloons" viewBox="0 0 120 140">
    <g stroke="#6E2F42" stroke-width="1.4" fill="none">
      <path d="M30 62Q36 96 56 136M62 50Q60 92 58 136M94 66Q80 100 60 136"/>
    </g>
    <ellipse cx="30" cy="38" rx="20" ry="24" fill="#B79BC0"/><path d="M27 62H33L30 67Z" fill="#B79BC0"/>
    <ellipse cx="62" cy="26" rx="21" ry="25" fill="#B8903F"/><path d="M59 50H65L62 55Z" fill="#B8903F"/>
    <ellipse cx="94" cy="42" rx="19" ry="23" fill="#8FA9A0"/><path d="M91 64H97L94 69Z" fill="#8FA9A0"/>
    <g fill="#fff" opacity=".5"><ellipse cx="22" cy="28" rx="4" ry="7"/><ellipse cx="54" cy="15" rx="4" ry="7"/><ellipse cx="87" cy="32" rx="4" ry="7"/></g>
  </symbol>

  <symbol id="i-flourish" viewBox="0 0 60 120">
    <path d="M46 6C20 30 14 70 40 114" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round"/>
    <path d="M30 20C14 42 12 74 26 100" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>
  </symbol>

  <symbol id="i-speaker" viewBox="0 0 24 24">
    <path d="M4 9H8L13 5V19L8 15H4Z" fill="currentColor"/>
    <path class="waves" d="M16 8.5C17.5 10 17.5 14 16 15.5M18.5 6C21.5 9 21.5 15 18.5 18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
    <path class="cross" d="M16 9L22 15M22 9L16 15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
  </symbol>
  <symbol id="i-phone" viewBox="0 0 24 24"><path fill="currentColor" d="M6.6 10.8a15.5 15.5 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1Z"/></symbol>
  <symbol id="i-wa" viewBox="0 0 24 24"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1-.7-.3-1.4-.7-2-1.3-.6-.5-1-1.1-1.3-1.7-.1-.2 0-.4.1-.5l.4-.5.3-.4v-.5l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1 2.7c.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.8 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z"/></symbol>
  <symbol id="i-pin" viewBox="0 0 24 24"><path fill="currentColor" d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z"/></symbol>
</defs>`;

export default function SvgSprite() {
  return (
    <svg
      width="0"
      height="0"
      style={{ position: "absolute" }}
      aria-hidden="true"
      focusable="false"
      dangerouslySetInnerHTML={{ __html: SPRITE }}
    />
  );
}

/** Reference a sprite symbol. */
export function Icon({ id, className }) {
  return (
    <svg className={className} aria-hidden="true">
      <use href={"#" + id} />
    </svg>
  );
}
