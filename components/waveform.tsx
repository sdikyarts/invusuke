import { collage as css, cx, fs, k, Piece, Pic } from "@/components/collage/collage";
import type { Placement, Trio } from "@/components/collage/collage";

/** The strip where Skip the cricket interrupts the waveform. */
export function Waveform({
  strip,
  cricket,
  size,
}: {
  strip: Placement;
  cricket: Placement;
  size: Trio;
}) {
  return (
    <div aria-hidden="true">
      <Piece {...strip} r={-3.5} w={900} h={170} className={css.shadow} style={{ background: "#101910" }}>
        <Pic src="/home/waveform-then-silence.svg" priority w={900} h={170} />
        <p
          className={cx(css.layer, css.fs, "whitespace-nowrap text-[#ebd498]")}
          style={{ ...fs(size), left: k(366), top: k(40), lineHeight: 1.25 }}
        >
          suspicious
        </p>
      </Piece>
      <Piece {...cricket} w={305} h={250}>
        <Pic src="/home/cricket.svg" w={305} h={250} />
      </Piece>
    </div>
  );
}
