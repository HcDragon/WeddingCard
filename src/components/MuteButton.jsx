import C from "../content.js";
import { Icon } from "./SvgSprite.jsx";

export default function MuteButton({ visible, muted, onToggle }) {
  return (
    <button
      className={"mute" + (muted ? " muted" : "")}
      type="button"
      hidden={!visible}
      aria-label={muted ? C.ui.muteOff : C.ui.muteOn}
      aria-pressed={muted}
      onClick={onToggle}
    >
      <Icon id="i-speaker" />
    </button>
  );
}
