import Svg, { Path, Ellipse, Rect, SvgProps, Circle } from "react-native-svg";

export const BurgerIcon = (props: SvgProps) => (
  <Svg width={512} height={512} viewBox="0 0 120 120" {...props}>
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

export const PizzaIcon = (props: SvgProps) => (
  <Svg width={512} height={512} viewBox="0 0 120 120" {...props}>
    <Path d="M60 16L102 96Q60 110 18 96Z" fill="#F7C35F" />
    <Path d="M18 96Q60 110 102 96L97 86Q60 99 23 86Z" fill="#D98A3A" />
    <Circle cx={58} cy={50} r={7} fill="#E2483D" />
    <Circle cx={46} cy={74} r={7} fill="#E2483D" />
    <Circle cx={74} cy={76} r={7} fill="#E2483D" />
    <Circle cx={64} cy={64} r={2.6} fill="#3B7A3A" />
    <Circle cx={52} cy={60} r={2.6} fill="#3B7A3A" />
  </Svg>
);

export const DrinkIcon = (props: SvgProps) => (
  <Svg width={512} height={512} viewBox="0 0 120 120" {...props}>
    <Path
      d="M66 30L76 8"
      stroke="#F6EFE7"
      strokeWidth={4}
      strokeLinecap="round"
    />
    <Path d="M34 38h52l-7 64a6 6 0 0 1-6 5H47a6 6 0 0 1-6-5z" fill="#FF7A1A" />
    <Rect x={30} y={30} width={60} height={10} rx={5} fill="#F6EFE7" />
    <Path d="M39 62h42" stroke="#FFB57A" strokeWidth={4} />
  </Svg>
);

export const DonutIcon = (props: SvgProps) => (
  <Svg width={512} height={512} viewBox="0 0 120 120" {...props}>
    <Path
      fillRule="evenodd"
      fill="#E8963A"
      d="M20 62a40 40 0 1 0 80 0a40 40 0 1 0-80 0zM48 62a12 12 0 1 0 24 0a12 12 0 1 0-24 0z"
    />
    <Path
      fillRule="evenodd"
      fill="#F27CB0"
      d="M25 60a35 35 0 1 0 70 0a35 35 0 1 0-70 0zM48 62a12 12 0 1 0 24 0a12 12 0 1 0-24 0z"
    />
    <Path
      d="M42 40l5 2M74 38l3 4M82 60l5-1M40 72l4 3M70 82l4-2M50 86l-2 3"
      stroke="#FFE8C2"
      strokeWidth={3}
      strokeLinecap="round"
    />
  </Svg>
);
