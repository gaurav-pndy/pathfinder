import { Coins, Confetti, Diamond, Heart, User, UsersThree, Wallet } from "@phosphor-icons/react";

const MAP = { solo: User, couple: Heart, family: UsersThree, friends: Confetti, cheap: Coins, moderate: Wallet, luxury: Diamond };

export default function OptionIcon({ name, size = 26 }) {
  const I = MAP[name] || User;
  return <I size={size} weight="duotone" aria-hidden="true" />;
}
