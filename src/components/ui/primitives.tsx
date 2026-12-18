import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Reveal } from '../motion/Reveal';

type Variant = 'primary' | 'lime' | 'outline' | 'ghost';
type Size = 'sm' | 'md' | 'lg';

type Base = { variant?: Variant; size?: Size; full?: boolean; children: ReactNode; className?: string };

type ButtonProps = Base & ButtonHTMLAttributes<HTMLButtonElement> & { to?: undefined; href?: undefined };
type LinkProps = Base & { to: string } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'>;
type AnchorProps = Base & { href: string; to?: undefined } & AnchorHTMLAttributes<HTMLAnchorElement>;

export function Button(props: ButtonProps | LinkProps | AnchorProps) {
  const { variant = 'primary', size = 'md', full, children, className = '' } = props;
  const cls = `btn btn--${variant} btn--${size}${full ? ' btn--full' : ''} ${className}`.trim();
  if ('to' in props && props.to) {
    const { variant: _v, size: _s, full: _f, children: _c, className: _cn, to, ...rest } = props;
    return (
      <Link className={cls} to={to} {...rest}>
        {children}
      </Link>
    );
  }
  if ('href' in props && props.href) {
    const { variant: _v, size: _s, full: _f, children: _c, className: _cn, href, ...rest } = props;
    return (
      <a className={cls} href={href} {...rest}>
        {children}
      </a>
    );
  }
  const { variant: _v, size: _s, full: _f, className: _cn, ...rest } = props as ButtonProps;
  return (
    <button className={cls} {...rest}>
      {children}
    </button>
  );
}

export function Container({
  children,
  wide,
  narrow,
  className = '',
}: {
  children: ReactNode;
  wide?: boolean;
  narrow?: boolean;
  className?: string;
}) {
  const mod = wide ? 'wrap--wide' : narrow ? 'wrap--narrow' : '';
  return <div className={`wrap ${mod} ${className}`.trim()}>{children}</div>;
}

export function SectionHead({
  eyebrow,
  title,
  copy,
  align = 'left',
  className = '',
  id,
}: {
  eyebrow?: string;
  title: ReactNode;
  copy?: ReactNode;
  align?: 'left' | 'center';
  className?: string;
  id?: string;
}) {
  return (
    <Reveal
      as="div"
      className={`section-head ${align === 'center' ? 'section-head--center' : ''} ${className}`.trim()}
    >
      {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
      <h2 id={id}>{title}</h2>
      {copy ? <p>{copy}</p> : null}
    </Reveal>
  );
}

export function Topline({ left, right, className = '' }: { left: string; right?: string; className?: string }) {
  return (
    <Reveal className={`topline ${className}`.trim()}>
      <span>{left}</span>
      {right ? <span>{right}</span> : null}
    </Reveal>
  );
}
