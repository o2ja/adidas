import Link from "next/link";

interface MobileMenuProps {
  links: { label: string; href: string }[];
  onClose: () => void;
}

export default function MobileMenu({ links, onClose }: MobileMenuProps) {
  return (
    <div className="md:hidden border-t border-adidas-gray-200 bg-white">
      <nav className="px-4 py-4 flex flex-col gap-3">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="text-sm font-medium text-adidas-gray-500 hover:text-black transition-colors uppercase tracking-wide"
            onClick={onClose}
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
