type Props = { src: string; alt: string; className?: string };
export function ClinicImage({ src, alt, className = "" }: Props) {
  return <img className={`clinic-image ${className}`} src={src} alt={alt} loading="lazy" decoding="async" width="800" height="600"/>;
}
