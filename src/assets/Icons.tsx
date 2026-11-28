import Svg, { Path, Ellipse, Rect, SvgProps } from "react-native-svg";

export const BurgerIcon = (props: SvgProps) => (
  <Svg
    width={512}
    height={512}
    viewBox="0 0 120 120"
    {...props}
  >
    <Path d="M18 58c0-26 84-26 84 0z" fill="#F2A541" />
    <Ellipse cx={44} cy={42} rx={3} ry={1.6} fill="#FFE8C2" />
    <Ellipse cx={60} cy={36} rx={3} ry={1.6} fill="#FFE8C2" />
    <Ellipse cx={76} cy={43} rx={3} ry={1.6} fill="#FFE8C2" />
    <Ellipse cx={52} cy={48} rx={3} ry={1.6} fill="#FFE8C2" />
    <Ellipse cx={68} cy={49} rx={3} ry={1.6} fill="#FFE8C2" />
    <Path
      d="M14 60h92l-6 7-8-5-8 6-8-6-8 6-8-6-8 6-8-6-8 6-8-6-8 5z"
      fill="#6CCB5F"
    />
    <Rect x={16} y={66} width={88} height={15} rx={7.5} fill="#6B3A22" />
    <Path d="M18 66h84l-10 9-9-5-10 8-9-7-10 8-9-7-10 7-9-6z" fill="#FFC93C" />
    <Rect x={18} y={83} width={84} height={15} rx={7.5} fill="#E8963A" />
  </Svg>
);

