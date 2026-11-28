import Svg, { Rect, G, Path, SvgProps } from "react-native-svg";

const Logo = (props: SvgProps) => (
  <Svg width={512} height={512} viewBox="0 0 36 36" {...props}>
    <Rect width={36} height={36} rx={11} fill="#FF7A1A" />
    <G
      transform="translate(8 8) scale(0.833)"
      fill="none"
      stroke="#1A0E05"
      strokeWidth={2.6}
      strokeLinecap="round"
    >
      <Path d="M7 3v8M4 3v5a3 3 0 0 0 6 0V3M7 11v10M17 3c-2 2-3 5-3 8h3v10" />
    </G>
  </Svg>
);
export default Logo;
