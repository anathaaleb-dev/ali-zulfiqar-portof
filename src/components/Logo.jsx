import logoAT from "../assets/icons/logo-at.svg";

export default function Logo({ className = "h-10 w-10" }) {
  return <img src={logoAT} alt="Logo AT" className={className} />;
}
